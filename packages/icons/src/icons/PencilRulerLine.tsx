import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PencilRulerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 5.33325V13.3333H6V5.33325H3.33333ZM2 4.66658L4.66667 1.33325L7.33333 4.66658V14.6666H2V4.66658ZM12.6667 10.6666V9.33325H10.6667V7.99992H12.6667V6.66658H11.3333V5.33325H12.6667V3.99992H10V13.3333H12.6667V11.9999H11.3333V10.6666H12.6667ZM9.33333 2.66659H13.3333C13.7015 2.66659 14 2.96507 14 3.33325V13.9999C14 14.3681 13.7015 14.6666 13.3333 14.6666H9.33333C8.96513 14.6666 8.66667 14.3681 8.66667 13.9999V3.33325C8.66667 2.96507 8.96513 2.66659 9.33333 2.66659Z" fill="currentColor"/>
    </svg>
  )
}
