import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GenderlessLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 4.71056C11.1129 5.03649 13 7.1311 13 9.6665C13 12.4279 10.7614 14.6665 8 14.6665C5.23857 14.6665 3 12.4279 3 9.6665C3 7.1311 4.88709 5.03649 7.33333 4.71056V0.666504H8.66667V4.71056ZM8 13.3332C10.0251 13.3332 11.6667 11.6916 11.6667 9.6665C11.6667 7.64144 10.0251 5.99984 8 5.99984C5.97495 5.99984 4.33333 7.64144 4.33333 9.6665C4.33333 11.6916 5.97495 13.3332 8 13.3332Z" fill="currentColor"/>
    </svg>
  )
}
