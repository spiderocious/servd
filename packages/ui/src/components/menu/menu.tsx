import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@servd/core'
import { Check } from '@icons'

export interface MenuItem {
  /** Stable key + default label source. */
  label: string
  /** Called when the item is chosen; the menu closes afterward. */
  onSelect: () => void
  /** Optional leading glyph. */
  icon?: ReactNode
  /** Marks the item as the current choice (shows a trailing check; `role="menuitemradio"`). */
  selected?: boolean
  /** Destructive register (e.g. "Delete"). */
  destructive?: boolean
  disabled?: boolean
}

export interface MenuProps {
  /** Whether the popover is open. Controlled by the trigger (e.g. `DropdownButton`). */
  open: boolean
  /** Close request — from Escape, click-outside, or after an item is chosen. */
  onClose: () => void
  /** The items to render. */
  items: MenuItem[]
  /** Horizontal edge the panel aligns to. Default `start` (left). */
  align?: 'start' | 'end'
  /**
   * How the panel is positioned:
   * - `anchored` (default) — `position: absolute` inside the relative root. Flows with the trigger;
   *   the original RFC #4 behavior. Keep for simple dropdowns where the trigger is not inside an
   *   overflow-clipping/scrolling container.
   * - `fixed` — the panel is portalled to `document.body` and positioned with `position: fixed`,
   *   anchored to the trigger rect. Escapes overflow clipping (table row `⋮`, header dropdowns),
   *   **flips above** when there is no room below, caps its height to the room it has (the list
   *   scrolls inside), and **follows the trigger** on scroll/resize (closes only once the trigger
   *   leaves the viewport). Use inside
   *   `DataTable` rows and the `DateRangePicker` popover.
   */
  positioning?: 'anchored' | 'fixed'
  /** Accessible name for the menu (maps to `aria-label`). */
  label?: string
  /**
   * Optional non-interactive content rendered ABOVE the items (e.g. an account's avatar + name, a
   * business identity line), separated from the items by a hairline. Not a menu item — it carries no
   * `role` and isn't in the arrow-key cycle. Omit for a plain item list (the default).
   */
  header?: ReactNode
  /**
   * Optional content rendered BELOW the items, separated by a hairline — e.g. a "Log out" row or a
   * secondary action. If it contains a focusable `[role^="menuitem"]` button it joins the arrow-key
   * cycle like any item; plain content is just rendered.
   */
  footer?: ReactNode
  /** The trigger + the anchored panel are wrapped in this relatively-positioned element. */
  children: ReactNode
  className?: string
}

const PANEL_WIDTH = 220
const GAP = 6
/** Breathing room kept between the panel and the viewport edge. */
const EDGE = 8
/** Never squeeze the list below this; it scrolls inside instead. */
const MIN_HEIGHT = 160

/**
 * Menu — an anchored popover list for `DropdownButton`, table row `⋮`, and other menu triggers.
 * `role="menu"` with `menuitem` / `menuitemradio` children, arrow-key navigation (↑/↓, Home/End),
 * Escape to close, click-outside to close, and focus-return to the trigger on close. Built from the
 * real multi-item dropdowns in `frontend/` (the date-range picker `owner-dashboard-screen.tsx:45`, the
 * business switcher `owner-shell.tsx:422`, and the table row menus in `owner-tables-screen.tsx` /
 * `owner-menu-group-screen.tsx`).
 *
 * Positioning is `anchored` by default (RFC #4 behavior — `position: absolute`). Pass
 * `positioning="fixed"` for the portal/anchored-flip/close-on-scroll upgrade (RFC #6 §2.3) needed by
 * row menus inside scrolling tables and header dropdowns, so the panel escapes overflow clipping and
 * flips above when there is no room below. The upgrade is additive: existing call sites are unchanged.
 *
 * The caller owns `open` (so the trigger can show an expanded caret); `Menu` renders the trigger via
 * `children` and the panel beside it (anchored) or portalled (fixed).
 */
export function Menu({
  open,
  onClose,
  items,
  align = 'start',
  positioning = 'anchored',
  label,
  header,
  footer,
  children,
  className,
}: Readonly<MenuProps>) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerFocusRef = useRef<HTMLElement | null>(null)
  const menuId = useId()
  const [fixedStyle, setFixedStyle] = useState<CSSProperties | null>(null)

  // Compute fixed-position coords from the trigger rect: align to the requested edge, open below when the
  // whole list fits, else above when it fits there, else on the roomier side capped to that space with the
  // list scrolling inside (a menu with many items must never run off-screen — Tariq's 13-category ⋮ menu
  // flipped above and lost its first items past the top edge). Only used when `positioning === 'fixed'`.
  const positionFixed = useCallback(() => {
    const root = rootRef.current
    const panel = panelRef.current
    if (!root || !panel) return
    const rect = root.getBoundingClientRect()
    // The trigger scrolled out of view: a detached floating list is worse than none.
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      onClose()
      return
    }
    const natural = panel.scrollHeight // full content height, even while capped
    const below = window.innerHeight - rect.bottom - GAP - EDGE
    const above = rect.top - GAP - EDGE
    const openBelow = natural <= below || (natural > above && below >= above)
    const room = Math.max(MIN_HEIGHT, openBelow ? below : above)
    const height = Math.min(natural, room)
    const top = openBelow ? rect.bottom + GAP : Math.max(EDGE, rect.top - GAP - height)
    const left = align === 'end' ? rect.right - PANEL_WIDTH : rect.left
    // Clamp horizontally into the viewport.
    const clampedLeft = Math.max(GAP, Math.min(left, window.innerWidth - PANEL_WIDTH - GAP))
    setFixedStyle({ position: 'fixed', top, left: clampedLeft, width: PANEL_WIDTH, maxHeight: room })
  }, [align, onClose])

  // Close on click outside the root (trigger) and outside the panel (which may be portalled).
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (rootRef.current?.contains(t)) return
      if (panelRef.current?.contains(t)) return
      onClose()
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open, onClose])

  // Fixed positioning: measure on open and keep it pinned to the trigger. Scrolling the page or resizing
  // re-anchors the panel instead of closing it (closing on ANY scroll made the menu flash open and shut
  // while a trackpad was still coasting, and on phones every address-bar show/hide is a resize). Scrolls
  // inside the panel itself (a long list) are ignored.
  useLayoutEffect(() => {
    if (!open || positioning !== 'fixed') return
    positionFixed()
    const onScroll = (e: Event) => {
      if (panelRef.current && e.target instanceof Node && panelRef.current.contains(e.target)) return
      positionFixed()
    }
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', positionFixed)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', positionFixed)
    }
  }, [open, positioning, positionFixed])

  // On open, remember the trigger and focus the first enabled item (or the selected one). On close,
  // return focus to the trigger that opened the menu. A `fixed` panel is `visibility: hidden` until it
  // has been measured, and a hidden element can't take focus — so wait until it is placed (otherwise
  // focus stayed on the trigger and Escape / the arrow keys did nothing).
  const placed = positioning !== 'fixed' || fixedStyle !== null
  useEffect(() => {
    if (open) {
      if (!placed) return
      triggerFocusRef.current = document.activeElement as HTMLElement | null
      const panel = panelRef.current
      if (!panel) return
      const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)'))
      const selected = buttons.find((b) => b.getAttribute('aria-checked') === 'true')
      ;(selected ?? buttons[0])?.focus()
    } else {
      setFixedStyle(null)
      if (triggerFocusRef.current) {
        triggerFocusRef.current.focus()
        triggerFocusRef.current = null
      }
    }
  }, [open, placed])

  // Escape closes the menu even when focus is not inside the panel (e.g. still on the trigger). Inside
  // the panel the panel's own key handler deals with it (and stops propagation).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (panelRef.current?.contains(document.activeElement)) return
      onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const focusByOffset = useCallback((from: HTMLElement, delta: number) => {
    const panel = panelRef.current
    if (!panel) return
    const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)'))
    const i = buttons.indexOf(from as HTMLButtonElement)
    if (i === -1) return
    const next = buttons[(i + delta + buttons.length) % buttons.length]
    next?.focus()
  }, [])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    switch (e.key) {
      case 'Escape':
        e.stopPropagation()
        onClose()
        break
      case 'ArrowDown':
        e.preventDefault()
        focusByOffset(target, 1)
        break
      case 'ArrowUp':
        e.preventDefault()
        focusByOffset(target, -1)
        break
      case 'Home': {
        e.preventDefault()
        panelRef.current?.querySelector<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)')?.focus()
        break
      }
      case 'End': {
        e.preventDefault()
        const all = panelRef.current?.querySelectorAll<HTMLButtonElement>('[role^="menuitem"]:not(:disabled)')
        all?.[all.length - 1]?.focus()
        break
      }
      default:
        break
    }
  }

  const isFixed = positioning === 'fixed'

  const panel = open ? (
    <div
      ref={panelRef}
      role="menu"
      id={menuId}
      aria-label={label}
      onKeyDown={onKeyDown}
      style={isFixed ? (fixedStyle ?? { position: 'fixed', visibility: 'hidden' }) : undefined}
      className={cn(
        'z-[70] flex flex-col gap-[2px] rounded-[12px] border border-border bg-panel p-[6px] shadow-modal',
        isFixed ? 'overflow-y-auto overscroll-contain' : 'overflow-hidden',
        'animate-[tooltip-in_120ms_ease-out]',
        isFixed
          ? ''
          : cn('absolute top-[calc(100%+6px)] w-[220px]', align === 'end' ? 'right-0' : 'left-0'),
      )}
    >
      {header != null && (
        <>
          <div className="px-[12px] py-[10px]">{header}</div>
          <div className="mx-[-6px] my-[2px] h-px bg-border" role="separator" />
        </>
      )}
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          role={item.selected !== undefined ? 'menuitemradio' : 'menuitem'}
          aria-checked={item.selected !== undefined ? item.selected : undefined}
          disabled={item.disabled}
          onClick={() => {
            item.onSelect()
            onClose()
          }}
          className={cn(
            'flex w-full shrink-0 items-center gap-[10px] rounded-[8px] px-[12px] py-[9px] text-left text-sm leading-5 transition-colors',
            'focus-visible:outline-none focus-visible:bg-page',
            'disabled:cursor-not-allowed disabled:opacity-50',
            item.destructive
              ? 'text-text-danger hover:bg-negative-bg'
              : item.selected
                ? 'bg-brand-muted font-medium text-brand'
                : 'text-text hover:bg-page',
          )}
        >
          {item.icon && <span className="shrink-0">{item.icon}</span>}
          <span className="flex-1 truncate">{item.label}</span>
          {item.selected && <Check size={16} className="shrink-0 text-brand" aria-hidden="true" />}
        </button>
      ))}
      {footer != null && (
        <>
          <div className="mx-[-6px] my-[2px] h-px bg-border" role="separator" />
          {footer}
        </>
      )}
    </div>
  ) : null

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {children}
      {isFixed ? (open ? createPortal(panel, document.body) : null) : panel}
    </div>
  )
}
