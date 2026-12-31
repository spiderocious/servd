import { cn } from '@servd/core'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ChipButtonTone = 'default' | 'danger'

export interface ChipButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Text tone: `default` dark text, `danger` red text (e.g. "Delete customer"). */
  tone?: ChipButtonTone
  /** An optional leading icon (14–16px). Figma's page chips are usually text-only. */
  leftIcon?: ReactNode
  children: ReactNode
}

const toneClass: Record<ChipButtonTone, string> = {
  default: 'text-text',
  danger: 'text-text-danger',
}

/**
 * ChipButton — the compact **kbd-bg pill** action from the Servd page header (Figma "Servd/Page/Button",
 * e.g. the Customer detail "Copy number" / "Delete customer" chips, 6329:117970). A filled `kbd-bg`
 * (#efefed) pill, `px-[12px] py-[8px]`, `rounded-pill`, Geist Medium 14px/20. Lower-emphasis than a
 * `Button`: no border, no fill colour — it reads as an inline control beside a subline, not a primary
 * action. `tone="danger"` paints the label red for destructive chips.
 *
 * Kept separate from `Button` (per the shared-vs-separate rule) rather than adding a 5th Button
 * variant, because the chip is a distinct, lower-emphasis affordance with its own tone model.
 */
export function ChipButton({
  tone = 'default',
  leftIcon,
  children,
  className,
  type = 'button',
  ...rest
}: Readonly<ChipButtonProps>) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center gap-[6px] whitespace-nowrap rounded-pill bg-kbd-bg px-[12px] py-[8px]',
        'text-[14px] font-medium leading-[20px] tracking-[-0.004em] transition-colors',
        'hover:bg-action-secondary-hover',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        toneClass[tone],
        className,
      )}
      {...rest}
    >
      {leftIcon ? <span className="flex shrink-0 items-center">{leftIcon}</span> : null}
      {children}
    </button>
  )
}
