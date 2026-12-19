import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Slideshow2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 11.3333V13.3333H12.0002V14.6666H4.00016V13.3333H7.3335V11.3333H2.66683C2.29864 11.3333 2.00016 11.0348 2.00016 10.6666V2.66659H1.3335V1.33325H14.6668V2.66659H14.0002V10.6666C14.0002 11.0348 13.7017 11.3333 13.3335 11.3333H8.66683ZM3.3335 9.99992H12.6668V2.66659H3.3335V9.99992ZM6.66683 3.99992L10.0002 6.33325L6.66683 8.66658V3.99992Z" fill="currentColor"/>
    </svg>
  )
}
