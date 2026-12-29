import { useEffect, useMemo, useState } from 'react'
import { ENV } from '@servd/api'
import { Box, Row, Stack, Tabs, WideModal, useBreakpoint, useToast } from '@servd/ui'
import type { QrCardOptions } from '@servd/ui'
import { useBusinessProfile } from '../../../../app/shell/api/use-business'
import { useSetTablePaused, type TableMenuGroup } from '../../api/use-tables'
import { displayLink, splitQrUrl } from '../../helpers/qr-link'
import { shuffleSlug, suggestSlug } from '../../helpers/slug'
import { tableTag } from '../../helpers/table-tag'
import type { OwnerTable, TableQrInfo } from '../../types/tables'
import { useQrActions } from '../../utils/use-qr-actions'
import { useTableDraft } from '../../utils/use-table-draft'
import { DetailsActions } from './details-actions'
import { DetailsFields } from './details-fields'
import { DetailsHeader } from './details-header'
import { QrSidePanel } from './qr-side-panel'

export interface TableDetailsEditorProps {
  /** The full table (with `menuGroupIds`). Mount with `key={table.id}` — the draft is seeded once. */
  table: OwnerTable
  qr: TableQrInfo | undefined
  tables: OwnerTable[]
  groups: TableMenuGroup[]
  businessName: string
  describe: (t: OwnerTable) => string
  onSwitch: (id: string) => void
  onClose: () => void
  onDelete: (t: OwnerTable) => void
}

const TABS = [
  { id: 'details', label: 'Details' },
  { id: 'qr', label: 'QR code' },
]

/** The details modal's content for one table: header, the two columns (tabs on phone, stacked on tablet),
 * the action bar, autosave, and the Enter-to-download shortcut. */
export function TableDetailsEditor({ table, qr, tables, groups, businessName, describe, onSwitch, onClose, onDelete }: Readonly<TableDetailsEditorProps>) {
  const { toast } = useToast()
  const bp = useBreakpoint()
  const draftApi = useTableDraft(table)
  const pauseM = useSetTablePaused()
  const [tab, setTab] = useState('details')
  const [accepting, setAccepting] = useState(table.status !== 'paused')

  const { draft, slugStatus } = draftApi
  const serverUrl = qr?.url ?? ''
  const { domain } = splitQrUrl(serverUrl || `${ENV.GUEST_LINK_BASE}/x`)
  // The preview follows the link being typed once the server confirms it's free; until then the saved one.
  const code = draft.slug && slugStatus === 'available' ? draft.slug : serverUrl ? splitQrUrl(serverUrl).code : 'preview'
  const url = serverUrl ? `https://${domain}/${code}` : ''
  const link = displayLink(url)
  const caption = draft.qr.label || table.label

  const logoUrl = useBusinessProfile().data?.logoUrl ?? null
  const card: QrCardOptions = useMemo(
    () => ({ value: url, colour: draft.qr.colour, logo: draft.qr.logo, logoUrl, frame: draft.qr.frame, cta: draft.qr.cta, caption, link }),
    [url, draft.qr, caption, link, logoUrl],
  )
  const actions = useQrActions(card, url)

  function close() {
    draftApi.flush()
    onClose()
  }

  function togglePaused(nextAccepting: boolean) {
    setAccepting(nextAccepting)
    pauseM.mutate(
      { id: table.id, paused: !nextAccepting },
      {
        onError: () => {
          setAccepting(!nextAccepting)
          toast('Could not update the table. Please try again.', 'error')
        },
      },
    )
  }

  // Enter downloads the PNG (the hint on the button) — but never while typing or on a focused control.
  const { download } = actions
  useEffect(() => {
    if (bp === 'base') return
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null
      const tag = el?.tagName
      if (e.key !== 'Enter' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || el?.isContentEditable) return
      if (url) void download('png')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [bp, url, download])

  const fields = (
    <DetailsFields
      groups={groups}
      draftApi={draftApi}
      domain={domain}
      accepting={accepting}
      onAcceptingChange={togglePaused}
      onSuggestSlug={() => draftApi.update({ slug: suggestSlug(businessName, table.tag ?? tableTag(table.label)) })}
      onShuffleSlug={() => draftApi.update({ slug: shuffleSlug(draft.slug || suggestSlug(businessName, table.tag ?? tableTag(table.label))) })}
    />
  )
  const side = (
    <QrSidePanel
      tables={tables}
      currentId={table.id}
      describe={describe}
      onSwitch={(id) => {
        draftApi.flush()
        onSwitch(id)
      }}
      url={url}
      link={link}
      tableLabel={table.label}
      style={draft.qr}
      onStyleChange={draftApi.updateQr}
    />
  )

  return (
    <WideModal
      open
      onClose={close}
      label={`${table.label} — table details and QR code`}
      header={<DetailsHeader tag={table.tag ?? tableTag(table.label)} name={table.label} saveState={draftApi.saveState} saveError={draftApi.saveError} onClose={close} />}
      footer={
        <DetailsActions
          actions={actions}
          ready={Boolean(url)}
          paused={!accepting}
          onTogglePause={() => togglePaused(!accepting)}
          onPreview={() => window.open(url, '_blank', 'noopener')}
          onDelete={() => {
            close()
            onDelete(table)
          }}
        />
      }
    >
      {bp === 'lg' ? (
        <Row gap={8} align="start" style={{ padding: '12px 24px 24px' }}>
          <div style={{ flex: 1, minWidth: 0, paddingTop: 16 }}>{fields}</div>
          <div style={{ width: 420, flexShrink: 0 }}>{side}</div>
        </Row>
      ) : bp === 'md' ? (
        <Stack gap={6} style={{ padding: '12px 24px 24px' }}>
          {fields}
          {side}
        </Stack>
      ) : (
        <Stack gap={4}>
          <Box px={4}>
            <Tabs tabs={TABS} value={tab} onChange={setTab} label="Table sections" />
          </Box>
          <Box px={4} pb={4}>
            {tab === 'details' ? fields : side}
          </Box>
        </Stack>
      )}
    </WideModal>
  )
}
