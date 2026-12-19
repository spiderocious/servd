import { cn } from '@servd/core'
import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import {
  PAD,
  MARGIN,
  RADIUS,
  BG,
  BORDER,
  COLOR,
  WIDTH,
  HEIGHT,
  MAX_W,
  type SpaceKey,
  type RadiusKey,
  type BgToken,
  type BorderToken,
  type ColorToken,
  type SizeKey,
  type MaxWKey,
} from '../_layout/scales'

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element (`section`, `article`, `ul`, …). Default `div`. */
  as?: ElementType
  /** Padding — all sides / x / y / per side. Spacing keys only (4pt grid → `--space-*`). */
  p?: SpaceKey
  px?: SpaceKey
  py?: SpaceKey
  pt?: SpaceKey
  pr?: SpaceKey
  pb?: SpaceKey
  pl?: SpaceKey
  /** Margin — all sides / x / y / per side. Spacing keys only. */
  m?: SpaceKey
  mx?: SpaceKey
  my?: SpaceKey
  mt?: SpaceKey
  mr?: SpaceKey
  mb?: SpaceKey
  ml?: SpaceKey
  /** Corner radius — one of the four design radii. */
  radius?: RadiusKey
  /** Background fill — a theme background token (never a raw color). */
  bg?: BgToken
  /** Border — a theme border token (sets `border` + color). */
  border?: BorderToken
  /** Text color — a theme text token. */
  color?: ColorToken
  /** Width — fill/viewport/auto/fit or a spacing-grid size. */
  w?: SizeKey
  /** Height — fill/viewport/auto/fit or a spacing-grid size. */
  h?: SizeKey
  /** Max width — a named container size. */
  maxW?: MaxWKey
  children?: ReactNode
}

/**
 * Box — the primitive box and the system's single styling escape hatch. Every other layout
 * primitive is a thinner wrapper around it. Props are **token-only**: spacing keys resolve to
 * `--space-*`, `radius`/`bg`/`border`/`color` to theme tokens. A consumer can never pass a raw
 * px value or a hex — that is the whole point of the layout layer, so screens stay Tailwind-free.
 *
 * `className` is forwarded (Box is the deliberate escape hatch), but inside a screen the
 * `no-tailwind-in-screens` rule still forbids raw utilities there; prefer the props.
 */
export function Box({
  as,
  p,
  px,
  py,
  pt,
  pr,
  pb,
  pl,
  m,
  mx,
  my,
  mt,
  mr,
  mb,
  ml,
  radius,
  bg,
  border,
  color,
  w,
  h,
  maxW,
  className,
  children,
  ...rest
}: Readonly<BoxProps>) {
  const Tag = as ?? 'div'

  return (
    <Tag
      className={cn(
        p !== undefined && PAD.p[p],
        px !== undefined && PAD.px[px],
        py !== undefined && PAD.py[py],
        pt !== undefined && PAD.pt[pt],
        pr !== undefined && PAD.pr[pr],
        pb !== undefined && PAD.pb[pb],
        pl !== undefined && PAD.pl[pl],
        m !== undefined && MARGIN.m[m],
        mx !== undefined && MARGIN.mx[mx],
        my !== undefined && MARGIN.my[my],
        mt !== undefined && MARGIN.mt[mt],
        mr !== undefined && MARGIN.mr[mr],
        mb !== undefined && MARGIN.mb[mb],
        ml !== undefined && MARGIN.ml[ml],
        radius !== undefined && RADIUS[radius],
        bg !== undefined && BG[bg],
        border !== undefined && BORDER[border],
        color !== undefined && COLOR[color],
        w !== undefined && WIDTH[w],
        h !== undefined && HEIGHT[h],
        maxW !== undefined && MAX_W[maxW],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
