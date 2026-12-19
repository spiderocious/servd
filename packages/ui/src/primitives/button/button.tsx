import { cn } from '@servd/core'
import { Loader2 } from '@icons'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonClasses } from './button-classes'
import type { ButtonVariant, ButtonSize, ButtonWeight } from './button-classes'

interface ButtonBase extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` is the default call-to-action. */
  variant?: ButtonVariant
  /** `md` (38px) is the default; `sm` (32px) for dense rows and toolbars. */
  size?: ButtonSize
  /** Text weight. `semibold` (default) or `medium` — `medium` matches the old `PillButton`. */
  weight?: ButtonWeight
  /** Shows a spinner and disables the button while an action is in flight. */
  loading?: boolean
  /** Icon rendered before the label (hidden while loading). */
  leftIcon?: ReactNode
  /** Icon rendered after the label (hidden while loading). */
  rightIcon?: ReactNode
  /** Stretch to the width of the parent. */
  fullWidth?: boolean
}

/**
 * A normal (labelled) button: `iconOnly` is absent/false and `children` is the label.
 * `aria-label` is optional here (the visible text names it).
 */
export interface LabelledButtonProps extends ButtonBase {
  iconOnly?: false
}

/**
 * A square icon-only button: `iconOnly` is true, `children` is the single icon, and `aria-label`
 * is REQUIRED (TS-enforced) because there is no visible text to name the control. Absorbs the
 * old hand-rolled `CloseButton` and the icon-only close buttons across the overlays.
 */
export interface IconOnlyButtonProps extends ButtonBase {
  iconOnly: true
  'aria-label': string
}

export type ButtonProps = LabelledButtonProps | IconOnlyButtonProps

/**
 * Button — the single button in the Servd system. Screens never hand-roll a `<button>`.
 * Ported from the old frontend `ui/primitives/button.tsx`; same design, same behavior. Visuals come
 * from the shared `buttonClasses` helper (see `button-classes.ts`), which `LinkButton` also uses so the
 * two can't drift. RFC #4 adds `weight` (absorbs `PillButton`, 45 sites) and `iconOnly` (absorbs
 * `CloseButton`, 3 sites — `aria-label` is type-required when `iconOnly`).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  weight = 'semibold',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  iconOnly = false,
  disabled,
  className,
  children,
  ...rest
}: Readonly<ButtonProps>) {
  const isDisabled = disabled ?? loading

  return (
    <button
      disabled={isDisabled}
      aria-busy={loading}
      className={cn(buttonClasses({ variant, size, weight, fullWidth, iconOnly }), className)}
      {...rest}
    >
      {loading ? (
        <Loader2 size={size === 'sm' ? 14 : 16} className="animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  )
}
