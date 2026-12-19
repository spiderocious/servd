import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EraserFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33327 12.6644H13.9999V13.9977H7.99993L5.33486 13.9994L1.00971 9.6742C0.749366 9.41387 0.749366 8.9918 1.00971 8.7314L8.0808 1.66035C8.34113 1.4 8.76327 1.4 9.0236 1.66035L14.2091 6.8458C14.4694 7.10613 14.4694 7.52827 14.2091 7.7886L9.33327 12.6644ZM10.4378 9.6742L12.7948 7.3172L8.5522 3.07457L6.19517 5.43159L10.4378 9.6742Z" fill="currentColor"/>
    </svg>
  )
}
