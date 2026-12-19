import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PokerDiamondsFill({ size = 16, ...props }: Readonly<IconProps>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2.69055 7.15562L7.48377 1.29725C7.7505 0.971232 8.24897 0.971232 8.5157 1.29724L13.309 7.15562C13.7108 7.64676 13.7108 8.35309 13.309 8.84429L8.5157 14.7026C8.24897 15.0286 7.7505 15.0286 7.48377 14.7026L2.69055 8.84429C2.2887 8.35309 2.2887 7.64676 2.69055 7.15562Z" fill="currentColor"/>
    </svg>
  )
}
