import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Check } from '@icons'
import { Button } from '../../primitives/button'
import { useIsMobile } from '../../primitives/layout/responsive'
import { Drawer } from '../drawer'

export interface FilterSection {
  /** Stable id (also the rail key). */
  id: string
  /** Rail label, e.g. "Status". */
  label: string
  /** How many values are chosen in this section — shows a count chip on the rail. */
  count?: number
  /** The pane for this section (compose `FilterChecklist`, inputs, …). */
  pane: ReactNode
}

export interface FilterPanelProps {
  open: boolean
  onClose: () => void
  sections: ReadonlyArray<FilterSection>
  onClear: () => void
  onApply: () => void
  /** Anchor the popover to the right edge of its (relatively positioned) parent. Default `end`. */
  align?: 'start' | 'end'
  className?: string
}

/**
 * FilterPanel — the filter popover (Figma "Filters" 6145:45898 + WhatsApp crop WA0009): a left rail of
 * categories (Date / Status / Amount / Tables / Menu items) beside the active category's pane, with
 * "Clear all" and "Apply filters" in the footer. A popover anchored under its trigger from `md` up (place
 * it inside a `position: relative` wrapper); a bottom sheet on phone where the rail becomes a row of
 * chips above the pane. Closes on outside click and Escape. Presentational: the caller owns the draft
 * selection and what Apply does.
 */
export function FilterPanel({ open, onClose, sections, onClear, onApply, align = 'end', className }: Readonly<FilterPanelProps>) {
  const isMobile = useIsMobile()
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    if (!open || isMobile) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    // Next tick so the click that opened the panel doesn't immediately close it.
    const t = setTimeout(() => document.addEventListener('mousedown', onDown), 0)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, isMobile, onClose])

  if (!open) return null
  const current = sections.find((s) => s.id === active) ?? sections[0]

  const footer = (
    <div className="flex items-center justify-between border-t border-border px-1 pt-4">
      <button
        type="button"
        onClick={onClear}
        className="cursor-pointer border-0 bg-transparent p-2 text-[15px] leading-5 font-medium text-brand hover:underline"
      >
        Clear all
      </button>
      <Button variant="primary" size="lg" className="px-6" onClick={onApply}>
        Apply filters
      </Button>
    </div>
  )

  const railItem = (s: FilterSection, chip: boolean) => (
    <button
      key={s.id}
      type="button"
      role="tab"
      aria-selected={s.id === current?.id}
      onClick={() => setActive(s.id)}
      className={cn(
        'flex cursor-pointer items-center gap-2 border-0 text-left text-[15px] leading-5 transition-colors',
        chip ? 'shrink-0 rounded-pill px-4 py-2' : 'w-full rounded-[12px] px-3 py-[11px]',
        s.id === current?.id ? 'bg-nav-item-active font-semibold text-text' : 'bg-transparent text-text-muted hover:bg-nav-item-active/50',
      )}
    >
      {s.label}
      {s.count ? (
        <span className="rounded-pill bg-brand px-1.5 text-[11px] leading-[18px] font-semibold text-white">{s.count}</span>
      ) : null}
    </button>
  )

  if (isMobile) {
    return (
      <Drawer open={open} onClose={onClose} direction="bottom" bare>
        <div className="flex flex-col gap-4">
          <h2 className="text-[18px] leading-6 font-semibold text-text">Filters</h2>
          <div role="tablist" aria-label="Filter by" className="-mx-4 flex gap-2 overflow-x-auto px-4">
            {sections.map((s) => railItem(s, true))}
          </div>
          <div className="min-h-[220px]">{current?.pane}</div>
          {footer}
        </div>
      </Drawer>
    )
  }

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="Filters"
      className={cn(
        'absolute top-full z-40 mt-2 flex w-[618px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[20px] border border-border bg-panel shadow-modal',
        align === 'end' ? 'right-0' : 'left-0',
        className,
      )}
    >
      <div role="tablist" aria-label="Filter by" className="flex w-[216px] shrink-0 flex-col gap-1 border-r border-border bg-page p-2">
        {sections.map((s) => railItem(s, false))}
      </div>
      <div className="flex min-h-[420px] min-w-0 flex-1 flex-col p-3">
        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-1">{current?.pane}</div>
        {footer}
      </div>
    </div>
  )
}

export interface FilterChecklistOption {
  value: string
  label: string
}

export interface FilterChecklistProps {
  options: ReadonlyArray<FilterChecklistOption>
  value: ReadonlySet<string>
  onChange: (next: Set<string>) => void
  /** Shown when `options` is empty. */
  empty?: ReactNode
}

/** FilterChecklist — a FilterPanel pane: a column of labelled square checkboxes (Figma Status pane). */
export function FilterChecklist({ options, value, onChange, empty }: Readonly<FilterChecklistProps>) {
  if (options.length === 0) return <p className="py-4 text-[14px] leading-5 text-text-muted">{empty ?? 'Nothing to filter by yet.'}</p>
  return (
    <div role="group" className="flex flex-col">
      {options.map((o) => {
        const checked = value.has(o.value)
        return (
          <button
            key={o.value}
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={() => {
              const next = new Set(value)
              if (checked) next.delete(o.value)
              else next.add(o.value)
              onChange(next)
            }}
            className="flex cursor-pointer items-center justify-between gap-3 border-0 bg-transparent py-3 text-left text-[15px] leading-5 text-text"
          >
            {o.label}
            <span
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border',
                checked ? 'border-brand bg-brand text-white' : 'border-border-strong bg-panel',
              )}
            >
              {checked ? <Check size={16} /> : null}
            </span>
          </button>
        )
      })}
    </div>
  )
}
