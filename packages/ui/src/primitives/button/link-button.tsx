import { cn } from '@servd/core'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { buttonClasses } from './button-classes'
import type { ButtonVariant, ButtonSize, ButtonWeight } from './button-classes'

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Visual style. Matches `Button` exactly (shared `buttonClasses`). */
  variant?: ButtonVariant
  /** `md` (38px) default; `sm` (32px) for dense rows. */
  size?: ButtonSize
  /** Text weight. `semibold` (default) or `medium`. */
  weight?: ButtonWeight
  /** Icon rendered before the label. */
  leftIcon?: ReactNode
  /** Icon rendered after the label. */
  rightIcon?: ReactNode
  /** Stretch to the width of the parent. */
  fullWidth?: boolean
  /**
   * Disable the link. Since `<a disabled>` isn't a thing, this drops `href`, sets
   * `aria-disabled`, and turns off pointer events.
   */
  disabled?: boolean
}

/**
 * LinkButton — a navigation control that LOOKS like a `Button` but IS an `<a>`, so it gets
 * middle-click, cmd/ctrl-click, open-in-new-tab and right-click→copy-link for free (an
 * `onClick={() => navigate(...)}` button silently breaks all of these). Shares the exact visual
 * contract with `Button` via `buttonClasses` so the two can't drift (RFC #4 §2.5).
 *
 * It is framework-agnostic: it renders a plain `<a href>`. Screens pass the href from `ROUTES`; the
 * router binding (SPA client-side navigation) is Agent-2's screen concern. Closes the 74
 * `navigate()`-on-click buttons + 10 `<Link to={ROUTES…}>` styled-as-button call sites.
 */
export function LinkButton({
  variant = 'primary',
  size = 'md',
  weight = 'semibold',
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled = false,
  href,
  className,
  children,
  ...rest
}: Readonly<LinkButtonProps>) {
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      className={cn(
        buttonClasses({ variant, size, weight, fullWidth }),
        disabled && 'pointer-events-none',
        className,
      )}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </a>
  )
}
