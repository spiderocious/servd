import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { SlugStatus } from '@servd/ui'
import { useSetTableMenuGroups, useSlugCheck, useUpdateTable } from '../api/use-tables'
import { withStyleDefaults } from '../helpers/qr-style'
import type { OwnerTable, QrStyle, TableUpdate } from '../types/tables'
import { apiErrorMessage } from './api-error-message'
import { useDebouncedValue } from './use-debounced-value'

/** The editable fields of the details modal. Everything here autosaves. */
export interface TableDraft {
  slug: string
  qr: QrStyle
  note: string
  requireGuestName: boolean
  payTiming: 'before' | 'after'
  menuGroupIds: string[]
}

export type SaveState = 'idle' | 'saving' | 'saved' | 'error'

const SAVE_DELAY_MS = 700
const SLUG_CHECK_DELAY_MS = 450

function fromTable(t: OwnerTable): TableDraft {
  const qr = withStyleDefaults(t.qrStyle)
  return {
    slug: t.slug ?? '',
    // The QR label defaults to the table's own name; it is only stored when the owner changes it.
    qr: { ...qr, label: qr.label || t.label },
    note: t.note ?? '',
    requireGuestName: t.requireGuestName ?? false,
    payTiming: t.payTiming ?? 'after',
    menuGroupIds: [...(t.menuGroupIds ?? [])],
  }
}

const sameIds = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|')
const sameStyle = (a: QrStyle, b: QrStyle) =>
  a.colour === b.colour && a.logo === b.logo && a.frame === b.frame && a.label === b.label && a.cta === b.cta

const SLUG_TEXT: Record<string, string> = {
  taken: 'That link is already taken',
  reserved: 'That link is reserved',
  invalid: 'Use 3–40 lowercase letters, numbers or hyphens',
}

export interface TableDraftApi {
  draft: TableDraft
  update: (patch: Partial<TableDraft>) => void
  /** Replace just the QR style fields. */
  updateQr: (patch: Partial<QrStyle>) => void
  saveState: SaveState
  saveError: string | null
  /** Save any pending change right now (call before closing). */
  flush: () => void
  slugStatus: SlugStatus
  slugText: string
}

/**
 * The details modal's working copy of a table, **autosaved**: edits are held in a draft, and ~0.7s after
 * the owner stops, only what changed is PATCHed (note, QR style, guest-name gate, link) and the menu groups
 * are replaced. A new link is only saved once the server says it's available. `flush()` saves immediately
 * (the modal calls it on close). The draft is seeded from the table ONCE — later refetches never clobber it —
 * so mount it with `key={table.id}`.
 */
export function useTableDraft(table: OwnerTable): TableDraftApi {
  const updateM = useUpdateTable()
  const groupsM = useSetTableMenuGroups()
  const [draft, setDraft] = useState<TableDraft>(() => fromTable(table))
  const saved = useRef<TableDraft>(fromTable(table))
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [saveError, setSaveError] = useState<string | null>(null)

  // ── link availability ──
  const debouncedSlug = useDebouncedValue(draft.slug, SLUG_CHECK_DELAY_MS)
  const slugSettled = debouncedSlug === draft.slug
  const slugQ = useSlugCheck(slugSettled ? draft.slug : '', table.id)
  const slugChecked = slugSettled && draft.slug !== '' && !slugQ.isFetching ? slugQ.data : undefined

  const { slugStatus, slugText } = useMemo((): { slugStatus: SlugStatus; slugText: string } => {
    if (draft.slug === '') return { slugStatus: 'idle', slugText: '' }
    if (!slugSettled || slugQ.isFetching) return { slugStatus: 'checking', slugText: 'Checking the link…' }
    if (slugChecked?.available) return { slugStatus: 'available', slugText: 'That link is available' }
    if (slugChecked) {
      const reason = slugChecked.reason ?? 'invalid'
      return { slugStatus: reason === 'taken' ? 'taken' : 'invalid', slugText: SLUG_TEXT[reason] ?? SLUG_TEXT['invalid'] ?? '' }
    }
    return { slugStatus: 'idle', slugText: '' }
  }, [draft.slug, slugSettled, slugQ.isFetching, slugChecked])

  const latest = useRef({ draft, slugStatus })
  useEffect(() => {
    latest.current = { draft, slugStatus }
  })

  const persist = useCallback(
    (next: TableDraft, slugOk: boolean) => {
      const prev = saved.current
      const patch: TableUpdate = {}
      if (next.note !== prev.note) patch.note = next.note
      if (next.requireGuestName !== prev.requireGuestName) patch.requireGuestName = next.requireGuestName
      if (next.payTiming !== prev.payTiming) patch.payTiming = next.payTiming
      if (!sameStyle(next.qr, prev.qr)) {
        // Only store a custom QR label; one equal to the table's name follows renames.
        patch.qrStyle = { ...next.qr, label: next.qr.label === table.label ? '' : next.qr.label }
      }
      const slugChanged = next.slug !== prev.slug && (next.slug === '' || slugOk)
      if (slugChanged) patch.slug = next.slug
      const groupsChanged = !sameIds(next.menuGroupIds, prev.menuGroupIds)
      if (Object.keys(patch).length === 0 && !groupsChanged) return

      setSaveState('saving')
      setSaveError(null)
      const done: Promise<unknown>[] = []
      if (Object.keys(patch).length > 0) done.push(updateM.mutateAsync({ id: table.id, patch }))
      if (groupsChanged) done.push(groupsM.mutateAsync({ id: table.id, menuGroupIds: next.menuGroupIds }))
      Promise.all(done)
        .then(() => {
          saved.current = {
            ...prev,
            note: next.note,
            requireGuestName: next.requireGuestName,
            payTiming: next.payTiming,
            qr: next.qr,
            menuGroupIds: next.menuGroupIds,
            slug: slugChanged ? next.slug : prev.slug,
          }
          setSaveState('saved')
        })
        .catch((err: unknown) => {
          setSaveState('error')
          setSaveError(apiErrorMessage(err, 'Couldn’t save your changes.'))
        })
    },
    // `mutateAsync` is a stable callback in TanStack Query, so this identity only changes with the table.
    [table.id, table.label, updateM.mutateAsync, groupsM.mutateAsync],
  )

  // Debounced autosave: whenever the draft (or the link's availability) settles, save what changed.
  const debouncedDraft = useDebouncedValue(draft, SAVE_DELAY_MS)
  useEffect(() => {
    if (debouncedDraft !== draft) return // still typing
    persist(draft, slugStatus === 'available')
  }, [debouncedDraft, draft, slugStatus, persist])

  const flush = useCallback(() => {
    persist(latest.current.draft, latest.current.slugStatus === 'available')
  }, [persist])

  const update = useCallback((patch: Partial<TableDraft>) => setDraft((d) => ({ ...d, ...patch })), [])
  const updateQr = useCallback((patch: Partial<QrStyle>) => setDraft((d) => ({ ...d, qr: { ...d.qr, ...patch } })), [])

  return { draft, update, updateQr, saveState, saveError, flush, slugStatus, slugText }
}
