import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Battery2ChargeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 8.00004H10.6668L7.3335 12.6667V9.33337H5.3335L8.66683 4.66671V8.00004ZM7.3335 4.00004H4.66683V13.3334H11.3335V4.00004H8.66683V2.66671H7.3335V4.00004ZM6.00016 2.66671V2.00004C6.00016 1.63185 6.29864 1.33337 6.66683 1.33337H9.3335C9.7017 1.33337 10.0002 1.63185 10.0002 2.00004V2.66671H12.0002C12.3684 2.66671 12.6668 2.96519 12.6668 3.33337V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V3.33337C3.3335 2.96519 3.63198 2.66671 4.00016 2.66671H6.00016Z" fill="currentColor"/>
    </svg>
  )
}
