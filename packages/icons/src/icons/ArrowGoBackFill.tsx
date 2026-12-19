import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowGoBackFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 4.6665V7.33317L1.3335 3.99984L5.3335 0.666504V3.33317H8.66683C11.6124 3.33317 14.0002 5.72098 14.0002 8.6665C14.0002 11.612 11.6124 13.9998 8.66683 13.9998H2.66683V12.6665H8.66683C10.876 12.6665 12.6668 10.8756 12.6668 8.6665C12.6668 6.45736 10.876 4.6665 8.66683 4.6665H5.3335Z" fill="currentColor"/>
    </svg>
  )
}
