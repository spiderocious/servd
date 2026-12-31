import { cn } from '@servd/core'
import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { COLOR, type ColorToken } from '../layout/_layout/scales'

export type TextSize =
  | 'xs'
  | 'body-sm'
  | 'sm'
  | 'body-lg'
  | 'base'
  | 'lg'
  | 'xl'
  | 'value'
  | 'stat'
  | '2xl'
  | 'promo'
  | 'title-sm'
  | 'title'
  | 'title-lg'
  | 'heading'
  | 'display'
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold'
export type TextAlign = 'start' | 'center' | 'end'

// The Servd owner/staff type ramp, mapped verbatim to Figma's named text styles (size / line-height /
// letter-spacing). Each token carries its tracking so screens never re-specify it.
//   xs       11–12  badges, kbd              (Nav/Badge 11·14, Kbd 12·16)
//   body-sm  13·18  helper / section copy    (Body/Small, -0.2%)
//   sm       14·20  labels, nav, dense body  (Nav/Label, -0.4%)
//   body-lg  15·20  body, subtitles, search  (Card/Label·Meta, Top bar/Search, -0.4%)
//   base     16·24  card / section titles    (Card/Title, -0.6%)
//   lg       18·24  larger headings
//   xl       20·28  section headlines
//   value    28·38  balance/stat value       (Partner Balance value, -2%)
//   stat     30·38  stat values              (Card/Value, -2%)
//   2xl      24·30  legacy large
//   promo    24·32  promo title              (Servd/Promo/Title, -2%) e.g. "Become a Servd partner"
//   title-sm 26·32  small page/done title    (Partner "You're now a Servd partner", -2%)
//   title    30·38  auth title               (Partner "Partner log in" / "Check your email")
//   title-lg 32·42  wizard title             (Partner "Where should we send…", -2.5%)
//   heading  34·42  section heading          (Page/Heading, -2.5%) e.g. "Your restaurants"
//   display  44·52  page title               (Page/Title, -2.5%) — body font (Geist), NOT Staatliches
const SIZE: Record<TextSize, string> = {
  xs: 'text-[12px] leading-[16px]',
  'body-sm': 'text-[13px] leading-[18px] tracking-[-0.002em]',
  sm: 'text-[14px] leading-[20px] tracking-[-0.004em]',
  'body-lg': 'text-[15px] leading-[20px] tracking-[-0.004em]',
  base: 'text-[16px] leading-[24px] tracking-[-0.006em]',
  lg: 'text-[18px] leading-[24px] tracking-[-0.01em]',
  xl: 'text-[20px] leading-[28px] tracking-[-0.01em]',
  value: 'text-[28px] leading-[38px] tracking-[-0.02em]',
  stat: 'text-[30px] leading-[38px] tracking-[-0.02em]',
  '2xl': 'text-[24px] leading-[30px] tracking-[-0.015em]',
  promo: 'text-[24px] leading-[32px] tracking-[-0.02em]',
  'title-sm': 'text-[26px] leading-[32px] tracking-[-0.02em]',
  title: 'text-[30px] leading-[38px] tracking-[-0.02em]',
  'title-lg': 'text-[32px] leading-[42px] tracking-[-0.025em]',
  heading: 'text-[34px] leading-[42px] tracking-[-0.025em]',
  display: 'text-[44px] leading-[52px] tracking-[-0.025em]',
}

const WEIGHT: Record<TextWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}

const ALIGN: Record<TextAlign, string> = {
  start: 'text-left',
  center: 'text-center',
  end: 'text-right',
}

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Element to render — `p` (default), `span`, `h1`–`h6`, `label`, etc. */
  as?: ElementType
  /** Type scale. Default `base`. */
  size?: TextSize
  /**
   * Font family. `'body'` (default) is Geist — all owner/staff UI. `'display'` is the branded
   * condensed face (Staatliches) used on the guest storefront only; it renders uppercase with a touch
   * of tracking, matching the guest menu's item/section headings.
   */
  font?: 'body' | 'display'
  /** Font weight. Default `normal`. */
  weight?: TextWeight
  /** Text color — a theme text token (never a raw color). Default `text`. */
  tone?: ColorToken
  /** Text alignment. */
  align?: TextAlign
  /** Clamp to a single line with an ellipsis. */
  truncate?: boolean
  children?: ReactNode
}

/**
 * Text — the typography primitive. Every piece of text in a screen goes through it, so screens never
 * reach for raw `text-sm`/`font-medium`/`text-text-muted` utilities (the `no-tailwind-in-screens`
 * rule). Token-only: `size`/`weight`/`align` map to the type scale, `tone` reuses the shared
 * `ColorToken` text tokens. Renders a `<p>` by default; pass `as` for a `span`, heading, or label.
 *
 * Built during the owner screen port — the design system shipped layout + components but no typography
 * primitive, which made zero-Tailwind text impossible. This closes that gap for the whole port.
 */
export function Text({
  as,
  size = 'base',
  font = 'body',
  weight = 'normal',
  tone = 'text',
  align,
  truncate = false,
  className,
  children,
  ...rest
}: Readonly<TextProps>) {
  const Tag = as ?? 'p'
  return (
    <Tag
      className={cn(
        SIZE[size],
        font === 'display' && 'font-display uppercase tracking-wide',
        WEIGHT[weight],
        COLOR[tone],
        align !== undefined && ALIGN[align],
        truncate && 'truncate',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
