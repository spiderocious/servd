import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Plug3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 14.6666H4.66667V13.3333H11.3333V14.6666ZM6.66667 3.33325H9.33333V1.33325H10.6667V3.33325H13.3333C13.7015 3.33325 14 3.63173 14 3.99992V9.99992C14 11.4727 12.8061 12.6666 11.3333 12.6666H4.66667C3.19391 12.6666 2 11.4727 2 9.99992V3.99992C2 3.63173 2.29848 3.33325 2.66667 3.33325H5.33333V1.33325H6.66667V3.33325ZM3.33333 9.99992C3.33333 10.7363 3.93029 11.3333 4.66667 11.3333H11.3333C12.0697 11.3333 12.6667 10.7363 12.6667 9.99992V4.66658H3.33333V9.99992Z" fill="currentColor"/>
    </svg>
  )
}
