import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown } from '@icons'
import { Button } from './button'
import type { ButtonVariant, ButtonSize, ButtonWeight } from './button-classes'
import { Menu } from '../../components/menu/menu'
import type { MenuItem } from '../../components/menu/menu'

export interface DropdownButtonProps {
  /** The trigger label. */
  children: ReactNode
  /** The menu items shown when open. */
  items: MenuItem[]
  variant?: ButtonVariant
  size?: ButtonSize
  weight?: ButtonWeight
  /** Leading icon on the trigger. */
  leftIcon?: ReactNode
  /** Which edge the menu aligns to. Default `end` (right), the common case for a trailing-caret button. */
  align?: 'start' | 'end'
  /** Accessible name for the menu. */
  menuLabel?: string
  disabled?: boolean
  className?: string
}

/**
 * DropdownButton — a `Button` with a trailing caret that opens a `Menu` of items. Composes the two
 * (no new visuals) so the trigger stays a real `Button` and the popover stays a real `Menu`. Built for
 * the multi-item dropdowns in `frontend/` (date-range picker `owner-dashboard-screen.tsx:45`, business
 * switcher `owner-shell.tsx:422`) — RFC #4 §2.4 option (a).
 */
export function DropdownButton({
  children,
  items,
  variant = 'secondary',
  size = 'md',
  weight = 'medium',
  leftIcon,
  align = 'end',
  menuLabel,
  disabled = false,
  className,
}: Readonly<DropdownButtonProps>) {
  const [open, setOpen] = useState(false)

  return (
    <Menu open={open} onClose={() => setOpen(false)} items={items} align={align} label={menuLabel} className={className}>
      <Button
        variant={variant}
        size={size}
        weight={weight}
        leftIcon={leftIcon}
        rightIcon={
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={open ? 'rotate-180 transition-transform' : 'transition-transform'}
          />
        }
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {children}
      </Button>
    </Menu>
  )
}
