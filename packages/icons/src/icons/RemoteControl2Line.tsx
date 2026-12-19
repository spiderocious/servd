import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RemoteControl2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0002 1.33337C12.3684 1.33337 12.6668 1.63185 12.6668 2.00004V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V2.00004C3.3335 1.63185 3.63198 1.33337 4.00016 1.33337H12.0002ZM11.3335 2.66671H4.66683V13.3334H11.3335V2.66671ZM10.0002 10V11.3334H8.66683V10H10.0002ZM7.3335 10V11.3334H6.00016V10H7.3335ZM8.66683 4.00004V5.33337H10.0002V6.66671H8.66616L8.66683 8.00004H7.3335L7.33283 6.66671H6.00016V5.33337H7.3335V4.00004H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
