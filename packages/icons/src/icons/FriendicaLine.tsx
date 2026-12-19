import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FriendicaLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 2.66671V6.00004H6.66683V7.33337H10.6668V11.3334H6.66683V13.3334H12.0002C12.7366 13.3334 13.3335 12.7364 13.3335 12V4.00004C13.3335 3.26366 12.7366 2.66671 12.0002 2.66671H10.6668ZM9.3335 2.66671H4.00016C3.26378 2.66671 2.66683 3.26366 2.66683 4.00004V12C2.66683 12.7364 3.26378 13.3334 4.00016 13.3334H5.3335V10H9.3335V8.66671H5.3335V4.66671H9.3335V2.66671ZM1.3335 4.00004C1.3335 2.52728 2.5274 1.33337 4.00016 1.33337H12.0002C13.4729 1.33337 14.6668 2.52728 14.6668 4.00004V12C14.6668 13.4728 13.4729 14.6667 12.0002 14.6667H4.00016C2.5274 14.6667 1.3335 13.4728 1.3335 12V4.00004Z" fill="currentColor"/>
    </svg>
  )
}
