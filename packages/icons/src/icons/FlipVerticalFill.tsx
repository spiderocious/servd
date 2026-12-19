import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlipVerticalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.33325H1.3335V8.66658H14.6668V7.33325ZM12.0002 4.66658H4.00016V2.66659H12.0002V4.66658ZM13.3335 2.66659C13.3335 1.93021 12.7366 1.33325 12.0002 1.33325H4.00016C3.26378 1.33325 2.66683 1.93021 2.66683 2.66659V4.66658C2.66683 5.40297 3.26378 5.99992 4.00016 5.99992H12.0002C12.7366 5.99992 13.3335 5.40297 13.3335 4.66658V2.66659ZM12.0002 9.99992C12.7366 9.99992 13.3335 10.5969 13.3335 11.3333V13.3333C13.3335 14.0697 12.7366 14.6666 12.0002 14.6666H4.00016C3.26378 14.6666 2.66683 14.0697 2.66683 13.3333V11.3333C2.66683 10.5969 3.26378 9.99992 4.00016 9.99992H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
