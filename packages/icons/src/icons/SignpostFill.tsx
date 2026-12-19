import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignpostFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 3.33325V1.33325H6.66667V3.33325H2.66667C2.29848 3.33325 2 3.63173 2 3.99992V9.33325C2 9.70145 2.29848 9.99992 2.66667 9.99992H11.6095L14.4714 7.13798C14.7317 6.87765 14.7317 6.45553 14.4714 6.19518L11.6095 3.33325H8ZM8 11.3333H6.66667V14.6666H8V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
