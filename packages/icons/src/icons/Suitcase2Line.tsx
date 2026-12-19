import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Suitcase2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 15.3333H10.6667V14.6666H5.33333V15.3333H4V14.6666H3.33333C2.59695 14.6666 2 14.0697 2 13.3333V4.66659C2 3.93021 2.59695 3.33325 3.33333 3.33325H5.33333V1.99992C5.33333 1.63173 5.63181 1.33325 6 1.33325H10C10.3682 1.33325 10.6667 1.63173 10.6667 1.99992V3.33325H12.6667C13.4031 3.33325 14 3.93021 14 4.66659V13.3333C14 14.0697 13.4031 14.6666 12.6667 14.6666H12V15.3333ZM12.6667 4.66659H3.33333V13.3333H12.6667V4.66659ZM6.66667 5.99992V11.9999H5.33333V5.99992H6.66667ZM10.6667 5.99992V11.9999H9.33333V5.99992H10.6667ZM9.33333 2.66659H6.66667V3.33325H9.33333V2.66659Z" fill="currentColor"/>
    </svg>
  )
}
