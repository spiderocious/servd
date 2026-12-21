import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { ChevronDown } from '@icons'
import { Menu } from '../../components/menu/menu'
import type { MenuItem } from '../../components/menu/menu'

export interface SplitButtonProps {
  /** The main action's label, e.g. "Download PNG". */
  children: ReactNode
  /** Runs the main action. */
  onClick: () => void
  /** Leading icon on the main action. */
  leftIcon?: ReactNode
  /** Short text on the toggle half — the current choice, e.g. "PNG". */
  toggleLabel: string
  /** The choices shown when the toggle half is pressed (e.g. file formats). */
  items: MenuItem[]
  /** Accessible name for the choices menu. */
  menuLabel?: string
  disabled?: boolean
  /** Stretch to the parent's width. */
  fullWidth?: boolean
  className?: string
}

/**
 * SplitButton — one primary pill with two hit areas: the main action (left) and a small toggle (right,
 * separated by a hairline) that opens a `Menu` to change the variant of that action — Figma "Download
 * button" (2184:14270): "Download PNG | PNG ⌄". Composes `Menu` for the choices; the main half is a real
 * `<button>`. Primary-only by design (it is a call-to-action with a format picker).
 */
export function SplitButton({
  children,
  onClick,
  leftIcon,
  toggleLabel,
  items,
  menuLabel,
  disabled = false,
  fullWidth = false,
  className,
}: Readonly<SplitButtonProps>) {
  const [open, setOpen] = useState(false)
  const half =
    'flex items-center transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
  return (
    <div
      className={cn(
        'flex items-stretch overflow-hidden rounded-pill bg-brand text-white',
        fullWidth ? 'w-full' : 'w-fit',
        disabled && 'opacity-50',
        className,
      )}
    >
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className={cn(half, 'min-w-0 flex-1 justify-center gap-2 px-4 py-[11px] text-sm font-medium leading-5')}
      >
        {leftIcon}
        <span className="truncate">{children}</span>
      </button>
      <span aria-hidden="true" className="w-px self-stretch bg-white opacity-30" />
      <Menu open={open} onClose={() => setOpen(false)} items={items} align="end" positioning="fixed" label={menuLabel} className="flex">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={menuLabel ?? 'Choose format'}
          disabled={disabled}
          onClick={() => setOpen((v) => !v)}
          className={cn(half, 'h-full gap-1.5 pl-3.5 pr-4 text-[13px] font-semibold leading-[18px]')}
        >
          {toggleLabel}
          <ChevronDown size={16} aria-hidden="true" className={cn('transition-transform', open && 'rotate-180')} />
        </button>
      </Menu>
    </div>
  )
}
