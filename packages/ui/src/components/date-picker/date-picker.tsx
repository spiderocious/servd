import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@servd/core'
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from '@icons'

/* ------------------------------------------------------------------ */
/* Pure date helpers — ISO `YYYY-MM-DD` strings, UTC, no timezone drift */
/* ------------------------------------------------------------------ */

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const PANEL_WIDTH = 304
const GAP = 8

/** Parse an ISO date (`YYYY-MM-DD`) to a UTC Date at midnight. */
function fromIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1))
}
/** A UTC Date → ISO `YYYY-MM-DD`. */
function toIso(d: Date): string {
  return d.toISOString().slice(0, 10)
}
/** Today as ISO, in the viewer's local calendar day (so "today" matches what they see). */
function todayIso(): string {
  const n = new Date()
  return toIso(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())))
}
/** `YYYY-MM` of an ISO date. */
const monthOf = (iso: string) => iso.slice(0, 7)
/** Shift a `YYYY-MM` month by `by` months. */
function shiftMonth(month: string, by: number): string {
  const d = fromIso(`${month}-01`)
  d.setUTCMonth(d.getUTCMonth() + by)
  return monthOf(toIso(d))
}
/** Add `n` days to an ISO date. */
function addDays(iso: string, n: number): string {
  const d = fromIso(iso)
  d.setUTCDate(d.getUTCDate() + n)
  return toIso(d)
}
/** Human label for a day, e.g. "Monday, 21 December 2026". */
function longDate(iso: string): string {
  return fromIso(iso).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
/** Short label for the trigger, e.g. "21 Dec 2026". */
function shortDate(iso: string): string {
  return fromIso(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export interface DatePickerProps {
  /** The selected day as ISO `YYYY-MM-DD`, or null when nothing is picked. */
  value: string | null
  /** Called with the chosen ISO day. */
  onChange: (iso: string) => void
  /** Earliest selectable day (ISO, inclusive). Days before are disabled. */
  minDate?: string
  /** Latest selectable day (ISO, inclusive). Default: today (future days disabled). */
  maxDate?: string
  /** Trigger text when `value` is null. Default "Pick a date". */
  placeholder?: string
  /** Which edge the panel aligns to. Default `end` (right-aligned, for a right-side toolbar). */
  align?: 'start' | 'end'
  /** Accessible label for the trigger + calendar group. Default "Choose a date". */
  label?: string
  className?: string
}

/**
 * DatePicker — a pill trigger that opens a single-month calendar popover to pick one day. A fresh
 * build in the house style of the landing-page booking calendar (month header + prev/next chevrons,
 * Mon–Sun grid, the selected day ringed), rebuilt tokens-only against the design system. Used for the
 * owner Orders board's date filter (note-2 #30), where the board shows one day's orders.
 *
 * Days outside `[minDate, maxDate]` are disabled (default `maxDate` = today, so you can't filter a
 * future day). The panel is portalled with fixed positioning so it escapes toolbar/overflow clipping,
 * flips above when there's no room below, and closes on outside-click / scroll / resize / Escape.
 * Arrow keys move between days (wrapping across weeks and months), Enter/Space picks the focused day.
 */
export function DatePicker({
  value,
  onChange,
  minDate,
  maxDate = todayIso(),
  placeholder = 'Pick a date',
  align = 'end',
  label = 'Choose a date',
  className,
}: Readonly<DatePickerProps>) {
  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState(() => monthOf(value ?? maxDate ?? todayIso()))
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const triggerFocusRef = useRef<HTMLElement | null>(null)
  const [fixedStyle, setFixedStyle] = useState<CSSProperties | null>(null)

  const inRange = useCallback(
    (iso: string) => (!minDate || iso >= minDate) && (!maxDate || iso <= maxDate),
    [minDate, maxDate],
  )

  // When the popover opens, jump the view to the selected day's month (or the latest allowed month).
  useEffect(() => {
    if (open) setMonth(monthOf(value ?? maxDate ?? todayIso()))
  }, [open, value, maxDate])

  // Fixed-position the portalled panel off the trigger rect; flip above when room below is tight.
  const positionFixed = useCallback(() => {
    const root = rootRef.current
    const panel = panelRef.current
    if (!root || !panel) return
    const rect = root.getBoundingClientRect()
    const panelH = panel.offsetHeight
    const spaceBelow = window.innerHeight - rect.bottom
    const flipAbove = spaceBelow < panelH + GAP && rect.top > spaceBelow
    const top = flipAbove ? rect.top - panelH - GAP : rect.bottom + GAP
    const left = align === 'end' ? rect.right - PANEL_WIDTH : rect.left
    const clampedLeft = Math.max(GAP, Math.min(left, window.innerWidth - PANEL_WIDTH - GAP))
    setFixedStyle({ position: 'fixed', top, left: clampedLeft, width: PANEL_WIDTH, zIndex: 50 })
  }, [align])

  useLayoutEffect(() => {
    if (!open) return
    positionFixed()
    const onScroll = () => setOpen(false)
    const onResize = () => setOpen(false)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [open, positionFixed])

  // Close on outside pointer-down (trigger + portalled panel both count as inside).
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (rootRef.current?.contains(t) || panelRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  // Focus management: focus the selected (or first selectable) day on open; restore to trigger on close.
  useEffect(() => {
    if (open) {
      triggerFocusRef.current = document.activeElement as HTMLElement | null
      requestAnimationFrame(() => {
        const panel = gridRef.current
        if (!panel) return
        const sel = panel.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
        const firstEnabled = panel.querySelector<HTMLButtonElement>('button[data-day]:not(:disabled)')
        ;(sel ?? firstEnabled)?.focus()
      })
    } else {
      setFixedStyle(null)
      triggerFocusRef.current?.focus()
      triggerFocusRef.current = null
    }
  }, [open])

  const monthStart = fromIso(`${month}-01`)
  const dayCount = new Date(
    Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 0),
  ).getUTCDate()
  const days = Array.from(
    { length: dayCount },
    (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`,
  )
  const canGoBack = !minDate || month > monthOf(minDate)
  const canGoOn = !maxDate || month < monthOf(maxDate)

  const pick = (iso: string) => {
    onChange(iso)
    setOpen(false)
  }

  const onGridKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    const from = target.dataset.day
    if (e.key === 'Escape') {
      e.stopPropagation()
      setOpen(false)
      return
    }
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (!step || !from) return
    e.preventDefault()
    let to = addDays(from, step)
    // Skip disabled days in the direction of travel, but never past the allowed range.
    for (let tries = 0; !inRange(to) && tries < 42; tries++) {
      const next = addDays(to, Math.sign(step))
      if ((step < 0 && next < (minDate ?? next)) || (step > 0 && next > (maxDate ?? next))) break
      to = next
    }
    if (!inRange(to)) return
    setMonth(monthOf(to))
    requestAnimationFrame(() =>
      gridRef.current?.querySelector<HTMLElement>(`[data-day="${to}"]`)?.focus(),
    )
  }

  const panel = (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={label}
      style={fixedStyle ?? undefined}
      className={cn(
        'flex flex-col gap-[4px] rounded-[14px] border border-border bg-panel p-[12px] shadow-[0px_8px_24px_0px_#0000001f]',
        !fixedStyle && 'absolute top-[calc(100%+8px)] right-0 w-[304px] z-50',
      )}
    >
      {/* Month header */}
      <div className="flex items-center justify-between pb-[2px]">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => setMonth(shiftMonth(month, -1))}
          className="flex size-[32px] items-center justify-center rounded-pill text-text-muted transition-colors hover:bg-page disabled:pointer-events-none disabled:text-border"
        >
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite" className="text-base font-medium text-text">
          {monthStart.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </span>
        <button
          type="button"
          aria-label="Next month"
          disabled={!canGoOn}
          onClick={() => setMonth(shiftMonth(month, 1))}
          className="flex size-[32px] items-center justify-center rounded-pill text-text-muted transition-colors hover:bg-page disabled:pointer-events-none disabled:text-border"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Weekday header */}
      <div aria-hidden className="grid grid-cols-7 pb-[2px] text-center text-xs text-text-muted">
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-[4px]">
            {d}
          </span>
        ))}
      </div>

      {/* Day grid */}
      <div ref={gridRef} role="grid" onKeyDown={onGridKeyDown} className="grid grid-cols-7 gap-[2px]">
        {days.map((iso, i) => {
          const enabled = inRange(iso)
          const on = iso === value
          const isToday = iso === todayIso()
          return (
            <button
              key={iso}
              type="button"
              data-day={iso}
              role="gridcell"
              disabled={!enabled}
              aria-pressed={on}
              aria-label={longDate(iso)}
              tabIndex={on || (!value && i === 0) ? 0 : -1}
              onClick={() => pick(iso)}
              style={
                i === 0
                  ? { gridColumnStart: ((fromIso(iso).getUTCDay() + 6) % 7) + 1 }
                  : undefined
              }
              className={cn(
                'relative flex h-[38px] items-center justify-center rounded-[10px] text-sm tabular-nums transition-colors',
                enabled
                  ? 'cursor-pointer text-text hover:bg-page'
                  : 'cursor-default text-border',
                on && 'bg-brand font-semibold text-white hover:bg-brand',
                !on && isToday && enabled && 'font-semibold text-brand',
              )}
            >
              {Number(iso.slice(8))}
            </button>
          )
        })}
      </div>
    </div>
  )

  return (
    <div ref={rootRef} className={cn('relative shrink-0', className)}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-[6px] rounded-pill border border-border px-[14px] py-[8px]',
          'text-sm font-medium leading-5 whitespace-nowrap text-text transition-colors hover:bg-page',
        )}
      >
        <Calendar size={16} className="shrink-0 text-text-muted" aria-hidden="true" />
        <span>{value ? shortDate(value) : placeholder}</span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={cn('shrink-0 text-text-muted transition-transform', open && 'rotate-180')}
        />
      </button>
      {/* First open paints anchored (giving the panel a measurable size); once positioned it portals
          to <body> with fixed coords so it escapes any toolbar/overflow clipping. */}
      {open ? (fixedStyle !== null ? createPortal(panel, document.body) : panel) : null}
    </div>
  )
}
