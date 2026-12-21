import { useState } from 'react'
import { Button, Menu, Row, Spacer, SplitButton, useBreakpoint } from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { CornerDownLeft, Download, ExternalLink, ImageIcon, Link2, MoreHorizontal, PauseCircle, PlayCircle, Printer, Trash2 } from '@icons'
import type { QrFormat } from '../../helpers/qr-file'
import type { QrActions } from '../../utils/use-qr-actions'

export interface DetailsActionsProps {
  actions: QrActions
  /** False until the link/QR info has loaded — nothing can be downloaded or printed before then. */
  ready: boolean
  paused: boolean
  onTogglePause: () => void
  onPreview: () => void
  onDelete: () => void
}

/** The kbd hint on the desktop Download button (Enter also triggers it). */
function EnterHint() {
  return (
    <span style={{ display: 'inline-flex', padding: 3, border: '1px solid rgba(255,255,255,0.35)', borderRadius: 5 }}>
      <CornerDownLeft size={14} aria-hidden="true" />
    </span>
  )
}

/**
 * The details modal's action bar. Desktop/tablet (Figma 198:50261): Print · Copy link · SVG · Pause table · ⋯
 * on the left, "Download PNG ⏎" on the right. Phone: the same actions collapse into ONE ⋯ menu beside a split
 * Download button, so the sticky bar stays two controls wide instead of a stack of buttons.
 */
export function DetailsActions({ actions, ready, paused, onTogglePause, onPreview, onDelete }: Readonly<DetailsActionsProps>) {
  const isPhone = useBreakpoint() === 'base'
  const [moreOpen, setMoreOpen] = useState(false)
  const [format, setFormat] = useState<QrFormat>('png')
  const busy = actions.busy !== null

  const pauseItem: MenuItem = {
    label: paused ? 'Resume table' : 'Pause table',
    icon: paused ? <PlayCircle size={16} /> : <PauseCircle size={16} />,
    onSelect: onTogglePause,
  }
  const previewItem: MenuItem = { label: 'Preview as guest', icon: <ExternalLink size={16} />, onSelect: onPreview, disabled: !ready }
  const deleteItem: MenuItem = { label: 'Delete table', icon: <Trash2 size={16} />, destructive: true, onSelect: onDelete }

  const items: MenuItem[] = isPhone
    ? [
        { label: 'Print', icon: <Printer size={16} />, onSelect: actions.print, disabled: !ready },
        { label: 'Copy link', icon: <Link2 size={16} />, onSelect: actions.copyLink, disabled: !ready },
        { label: 'Download SVG', icon: <Download size={16} />, onSelect: () => void actions.download('svg'), disabled: !ready },
        pauseItem,
        previewItem,
        deleteItem,
      ]
    : [previewItem, deleteItem]

  const more = (
    <Menu open={moreOpen} onClose={() => setMoreOpen(false)} items={items} align="end" positioning="fixed" label="More actions">
      <Button variant="secondary" iconOnly aria-label="More actions" aria-haspopup="menu" aria-expanded={moreOpen} onClick={() => setMoreOpen((v) => !v)}>
        <MoreHorizontal size={18} aria-hidden="true" />
      </Button>
    </Menu>
  )

  if (isPhone) {
    return (
      <Row gap={2} align="center">
        <div style={{ flex: 1, minWidth: 0 }}>
          <SplitButton
            fullWidth
            leftIcon={<ImageIcon size={16} />}
            toggleLabel={format.toUpperCase()}
            menuLabel="Download format"
            disabled={!ready || busy}
            onClick={() => void actions.download(format)}
            items={[
              { label: 'PNG image', selected: format === 'png', onSelect: () => setFormat('png') },
              { label: 'SVG (vector, for print)', selected: format === 'svg', onSelect: () => setFormat('svg') },
            ]}
          >
            Download {format.toUpperCase()}
          </SplitButton>
        </div>
        {more}
      </Row>
    )
  }

  return (
    <Row gap={3} align="center">
      <Button variant="secondary" weight="medium" leftIcon={<Printer size={16} />} onClick={actions.print} disabled={!ready}>
        Print
      </Button>
      <Button variant="secondary" weight="medium" leftIcon={<Link2 size={16} />} onClick={actions.copyLink} disabled={!ready}>
        Copy link
      </Button>
      <Button variant="secondary" weight="medium" leftIcon={<Download size={16} />} onClick={() => void actions.download('svg')} disabled={!ready || busy}>
        SVG
      </Button>
      <Button variant="secondary" weight="medium" leftIcon={paused ? <PlayCircle size={16} /> : <PauseCircle size={16} />} onClick={onTogglePause}>
        {paused ? 'Resume table' : 'Pause table'}
      </Button>
      {more}
      <Spacer grow />
      <Button weight="medium" rightIcon={<EnterHint />} onClick={() => void actions.download('png')} disabled={!ready || busy} loading={actions.busy === 'png'}>
        Download PNG
      </Button>
    </Row>
  )
}
