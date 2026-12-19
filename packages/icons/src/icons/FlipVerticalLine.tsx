import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlipVerticalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.33325H1.3335V8.66658H14.6668V7.33325ZM12.0002 1.33325C12.7366 1.33325 13.3335 1.93021 13.3335 2.66659V4.66658C13.3335 5.40297 12.7366 5.99992 12.0002 5.99992H4.00016C3.26378 5.99992 2.66683 5.40297 2.66683 4.66658V2.66659C2.66683 1.93021 3.26378 1.33325 4.00016 1.33325H12.0002ZM12.0002 13.3333H4.00016V11.3333H12.0002V13.3333ZM13.3335 11.3333C13.3335 10.5969 12.7366 9.99992 12.0002 9.99992H4.00016C3.26378 9.99992 2.66683 10.5969 2.66683 11.3333V13.3333C2.66683 14.0697 3.26378 14.6666 4.00016 14.6666H12.0002C12.7366 14.6666 13.3335 14.0697 13.3335 13.3333V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
