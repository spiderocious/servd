import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BatterySaverLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 1.33337C9.7017 1.33337 10.0002 1.63185 10.0002 2.00004V2.66671H12.0002C12.3684 2.66671 12.6668 2.96519 12.6668 3.33337V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V3.33337C3.3335 2.96519 3.63198 2.66671 4.00016 2.66671H6.00016V2.00004C6.00016 1.63185 6.29864 1.33337 6.66683 1.33337H9.3335ZM8.66683 2.66671H7.3335V4.00004H4.66683V13.3334H11.3335V4.00004H8.66683V2.66671ZM8.66683 6.00004V8.00004H10.6668V9.33337H8.66683V11.3334H7.3335V9.33337H5.3335V8.00004H7.3335V6.00004H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
