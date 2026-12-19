import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PassportFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 1.33325C13.7015 1.33325 14 1.63173 14 1.99992V13.9999C14 14.3681 13.7015 14.6666 13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3681 2 13.9999V1.99992C2 1.63173 2.29848 1.33325 2.66667 1.33325H13.3333ZM10.6667 10.6666H5.33333V11.9999H10.6667V10.6666ZM8 3.99992C6.52724 3.99992 5.33333 5.19383 5.33333 6.66658C5.33333 8.13932 6.52724 9.33325 8 9.33325C9.47273 9.33325 10.6667 8.13932 10.6667 6.66658C10.6667 5.19383 9.47273 3.99992 8 3.99992ZM8 5.33325C8.7364 5.33325 9.33333 5.9302 9.33333 6.66658C9.33333 7.40299 8.7364 7.99992 8 7.99992C7.2636 7.99992 6.66667 7.40299 6.66667 6.66658C6.66667 5.9302 7.2636 5.33325 8 5.33325Z" fill="currentColor"/>
    </svg>
  )
}
