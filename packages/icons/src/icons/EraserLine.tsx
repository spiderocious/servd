import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EraserLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.72376 5.90299L2.42393 9.2028L5.88681 12.6657L6.66657 12.6652V12.6644H7.4476L9.9664 10.1456L5.72376 5.90299ZM6.66657 4.96018L10.9092 9.2028L12.7948 7.3172L8.5522 3.07457L6.66657 4.96018ZM9.33327 12.6644H13.9999V13.9977H7.99993L5.33486 13.9994L1.00971 9.6742C0.749366 9.41387 0.749366 8.9918 1.00971 8.7314L8.0808 1.66035C8.34113 1.4 8.76327 1.4 9.0236 1.66035L14.2091 6.8458C14.4694 7.10613 14.4694 7.52827 14.2091 7.7886L9.33327 12.6644Z" fill="currentColor"/>
    </svg>
  )
}
