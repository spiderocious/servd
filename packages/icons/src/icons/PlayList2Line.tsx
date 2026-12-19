import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayList2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 11.9999V13.3333H1.3335V11.9999H14.6668ZM1.3335 2.33325L6.66683 5.66659L1.3335 8.99992V2.33325ZM14.6668 7.33325V8.66659H8.00016V7.33325H14.6668ZM2.66683 4.73892V6.59425L4.1511 5.66659L2.66683 4.73892ZM14.6668 2.66659V3.99992H8.00016V2.66659H14.6668Z" fill="currentColor"/>
    </svg>
  )
}
