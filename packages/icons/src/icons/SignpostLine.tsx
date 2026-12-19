import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignpostLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 3.33325H11.6095L14.4714 6.19518C14.7317 6.45553 14.7317 6.87765 14.4714 7.13798L11.6095 9.99992H8V14.6666H6.66667V9.99992H2.66667C2.29848 9.99992 2 9.70145 2 9.33325V3.99992C2 3.63173 2.29848 3.33325 2.66667 3.33325H6.66667V1.33325H8V3.33325ZM11.0572 8.66658L13.0572 6.66658L11.0572 4.66658H3.33333V8.66658H11.0572Z" fill="currentColor"/>
    </svg>
  )
}
