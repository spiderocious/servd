import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Equalizer2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 4.66659C2 3.37792 3.04467 2.33325 4.33333 2.33325C5.622 2.33325 6.66667 3.37792 6.66667 4.66659C6.66667 5.95525 5.622 6.99992 4.33333 6.99992C3.04467 6.99992 2 5.95525 2 4.66659ZM13.3333 5.33325H8V3.99992H13.3333V5.33325ZM9.33333 11.3333C9.33333 10.0446 10.378 8.99992 11.6667 8.99992C12.9553 8.99992 14 10.0446 14 11.3333C14 12.6219 12.9553 13.6666 11.6667 13.6666C10.378 13.6666 9.33333 12.6219 9.33333 11.3333ZM8 10.6666V11.9999H2.66667V10.6666H8Z" fill="currentColor"/>
    </svg>
  )
}
