import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Box, Button, Row, Spacer, Stack, Text } from '@servd/ui'
import { Check, SlidersHorizontal } from '@icons'
import type { OwnerArea } from '../types/tables'

export type TableStatusFilter = 'active' | 'paused' | 'inactive' | null

export interface TableFilters {
  status: TableStatusFilter
  areaId: string | null
}

const PANEL_WIDTH = 260
const GAP = 8

const STATUS_OPTIONS: { value: TableStatusFilter; label: string }[] = [
  { value: null, label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
]

/**
 * TableFilterMenu — the owner tables "Filter view" popover (note-2 #30). Two single-select groups,
 * Status and Area, applied by the backend (?status=&area= via useTables). A tables-feature widget (one
 * app uses it), composed from `@servd/ui` primitives with zero Tailwind; it owns a small portalled,
 * fixed-position panel (same pattern as the DatePicker) so it escapes the toolbar's clipping, flips
 * above when room below is tight, and closes on outside-click / scroll / resize / Escape.
 *
 * The trigger button carries a dot when any filter is active, and the panel's "Clear" resets both.
 */
export function TableFilterMenu({
  value,
  onChange,
  areas,
}: Readonly<{
  value: TableFilters
  onChange: (next: TableFilters) => void
  areas: OwnerArea[]
}>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerFocusRef = useRef<HTMLElement | null>(null)
  const [fixedStyle, setFixedStyle] = useState<CSSProperties | null>(null)

  const active = value.status !== null || value.areaId !== null

  const positionFixed = () => {
    const root = rootRef.current
    const panel = panelRef.current
    if (!root || !panel) return
    const rect = root.getBoundingClientRect()
    const panelH = panel.offsetHeight
    const spaceBelow = window.innerHeight - rect.bottom
    const flipAbove = spaceBelow < panelH + GAP && rect.top > spaceBelow
    const top = flipAbove ? rect.top - panelH - GAP : rect.bottom + GAP
    const left = rect.right - PANEL_WIDTH
    const clampedLeft = Math.max(GAP, Math.min(left, window.innerWidth - PANEL_WIDTH - GAP))
    setFixedStyle({ position: 'fixed', top, left: clampedLeft, width: PANEL_WIDTH, zIndex: 50 })
  }

  useLayoutEffect(() => {
    if (!open) return
    positionFixed()
    const close = () => setOpen(false)
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      setFixedStyle(null)
      triggerFocusRef.current?.focus()
      triggerFocusRef.current = null
      return
    }
    triggerFocusRef.current = document.activeElement as HTMLElement | null
    const onPointerDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (rootRef.current?.contains(t) || panelRef.current?.contains(t)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const OptionRow = ({
    label,
    selected,
    onSelect,
  }: {
    label: string
    selected: boolean
    onSelect: () => void
  }) => (
    <Box
      as="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={onSelect}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        height: 36,
        paddingInline: 10,
        borderRadius: 8,
        textAlign: 'left',
        cursor: 'pointer',
        background: selected ? 'var(--color-page-bg)' : 'transparent',
      }}
    >
      <Text size="sm" weight={selected ? 'semibold' : 'normal'}>
        {label}
      </Text>
      <Spacer grow />
      {selected ? (
        <Box aria-hidden style={{ display: 'flex', color: 'var(--color-brand)' }}>
          <Check size={16} />
        </Box>
      ) : null}
    </Box>
  )

  const panel = (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Filter tables"
      style={{
        ...(fixedStyle ?? {}),
        borderRadius: 14,
        border: '1px solid var(--color-border)',
        background: 'var(--color-panel-bg)',
        padding: 12,
        boxShadow: '0px 8px 24px 0px #0000001f',
        ...(fixedStyle ? {} : { position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: PANEL_WIDTH, zIndex: 50 }),
      }}
    >
      <Stack gap={4}>
        <Stack gap={1}>
          <Text size="xs" weight="semibold" tone="text-muted" style={{ paddingInline: 10 }}>
            STATUS
          </Text>
          {STATUS_OPTIONS.map((o) => (
            <OptionRow
              key={o.label}
              label={o.label}
              selected={value.status === o.value}
              onSelect={() => onChange({ ...value, status: o.value })}
            />
          ))}
        </Stack>

        <Stack gap={1}>
          <Text size="xs" weight="semibold" tone="text-muted" style={{ paddingInline: 10 }}>
            AREA
          </Text>
          <OptionRow
            label="All areas"
            selected={value.areaId === null}
            onSelect={() => onChange({ ...value, areaId: null })}
          />
          {areas.map((a) => (
            <OptionRow
              key={a.id}
              label={a.name}
              selected={value.areaId === a.id}
              onSelect={() => onChange({ ...value, areaId: a.id })}
            />
          ))}
        </Stack>

        <Row align="center">
          <Button
            variant="ghost"
            size="sm"
            disabled={!active}
            onClick={() => onChange({ status: null, areaId: null })}
          >
            Clear
          </Button>
          <Spacer grow />
          <Button size="sm" onClick={() => setOpen(false)}>
            Done
          </Button>
        </Row>
      </Stack>
    </div>
  )

  return (
    <div ref={rootRef} style={{ position: 'relative', flexShrink: 0 }}>
      <Button
        variant="secondary"
        leftIcon={<SlidersHorizontal size={16} />}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {active ? 'Filter view ·' : 'Filter view'}
      </Button>
      {open ? (fixedStyle !== null ? createPortal(panel, document.body) : panel) : null}
    </div>
  )
}
