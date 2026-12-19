import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TimerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.7451 3.97857L12.7141 3.00965L13.6569 3.95246L12.6879 4.92138C13.509 5.94783 14 7.24984 14 8.6665C14 11.9802 11.3137 14.6665 8 14.6665C4.68629 14.6665 2 11.9802 2 8.6665C2 5.3528 4.68629 2.6665 8 2.6665C9.41667 2.6665 10.7187 3.15748 11.7451 3.97857ZM8 13.3332C10.5773 13.3332 12.6667 11.2438 12.6667 8.6665C12.6667 6.08918 10.5773 3.99984 8 3.99984C5.42267 3.99984 3.33333 6.08918 3.33333 8.6665C3.33333 11.2438 5.42267 13.3332 8 13.3332ZM7.33333 5.33317H8.66667V9.33317H7.33333V5.33317ZM5.33333 0.666504H10.6667V1.99984H5.33333V0.666504Z" fill="currentColor"/>
    </svg>
  )
}
