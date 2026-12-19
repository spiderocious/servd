import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GenderlessFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 4.71056V0.666504H8.66667V4.71056C11.1129 5.03649 13 7.1311 13 9.6665C13 12.4279 10.7614 14.6665 8 14.6665C5.23857 14.6665 3 12.4279 3 9.6665C3 7.1311 4.88709 5.03649 7.33333 4.71056Z" fill="currentColor"/>
    </svg>
  )
}
