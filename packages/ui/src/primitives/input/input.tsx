import { cn } from '@servd/core'
import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Inline error — sets the negative border/ring and the aria wiring. */
  error?: string
  /** Element pinned inside the left edge (icon, prefix). Adds left padding sized to the element. */
  leftElement?: ReactNode
  /** Element pinned inside the right edge (icon, action). Adds right padding sized to the element. */
  rightElement?: ReactNode
}

/** Horizontal gap (px) between the input's edge and the adornment, and between the adornment and the
 * text. Matches the `left-3` / `right-3` (12px) edge inset the adornment is positioned at. */
const EDGE_INSET = 12
const TEXT_GAP = 8

/**
 * Input — the single text input. Ported from the old frontend `ui/primitives/input.tsx`; same
 * design + behavior, Tailwind rewritten to v4 shorthand against the theme. Pair it with
 * `FormField` for the label/error layout; `error` here only drives the input's own red state.
 *
 * Left/right adornments (`leftElement` / `rightElement`) are measured at render and the input's
 * padding on that side is set to clear them. The old fixed `pl-10` only fit a single icon, so a wide
 * prefix like a "🇳🇬 +234" dial code overlapped the typed text; sizing to the real adornment width
 * fixes that for any adornment, icon or text, without per-call-site tuning.
 */
export function Input({
  error,
  leftElement,
  rightElement,
  className,
  id,
  style,
  ...rest
}: Readonly<InputProps>) {
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const [leftPad, setLeftPad] = useState<number | null>(null)
  const [rightPad, setRightPad] = useState<number | null>(null)

  // Measure each adornment and pad the input to clear it. useLayoutEffect so the padding is applied
  // before paint (no flash of overlapping text); a ResizeObserver keeps it correct if the adornment's
  // size changes (font load, locale change, dynamic content).
  useLayoutEffect(() => {
    const measure = (el: HTMLElement | null, set: (n: number | null) => void) => {
      if (!el) {
        set(null)
        return () => {}
      }
      const update = () => set(EDGE_INSET + el.offsetWidth + TEXT_GAP)
      update()
      const ro = new ResizeObserver(update)
      ro.observe(el)
      return () => ro.disconnect()
    }
    const disposeLeft = measure(leftRef.current, setLeftPad)
    const disposeRight = measure(rightRef.current, setRightPad)
    return () => {
      disposeLeft()
      disposeRight()
    }
  }, [leftElement, rightElement])

  // Inline padding overrides the Tailwind fallback once measured; before measurement the fallback
  // `pl-10`/`pr-10` keeps the text clear so the first paint never overlaps.
  const padStyle: CSSProperties = {
    ...(leftPad !== null ? { paddingLeft: leftPad } : null),
    ...(rightPad !== null ? { paddingRight: rightPad } : null),
    ...style,
  }

  return (
    <div className="relative flex items-center">
      {leftElement ? (
        <div
          ref={leftRef}
          className="pointer-events-none absolute left-3 flex items-center text-text-muted"
        >
          {leftElement}
        </div>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error && id ? `${id}-error` : undefined}
        className={cn(
          'h-10 w-full rounded-input bg-panel px-3',
          'border border-border text-text',
          'text-sm leading-5 placeholder:text-text-muted',
          'outline-none transition-colors',
          'focus:border-border-focus focus:ring-1 focus:ring-border-focus',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-negative focus:border-negative focus:ring-negative',
          leftElement && 'pl-10',
          rightElement && 'pr-10',
          className,
        )}
        style={padStyle}
        {...rest}
      />
      {rightElement ? (
        <div ref={rightRef} className="absolute right-3 flex items-center text-text-muted">
          {rightElement}
        </div>
      ) : null}
    </div>
  )
}
