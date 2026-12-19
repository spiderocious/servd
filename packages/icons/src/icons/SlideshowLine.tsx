import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SlideshowLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 14V15.3333H7.3335V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4H14.6668V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H8.66683ZM2.66683 12.6667H13.3335V5.33333H2.66683V12.6667ZM8.66683 6.66667H12.0002V8H8.66683V6.66667ZM8.66683 9.33333H12.0002V10.6667H8.66683V9.33333ZM6.00016 6.66667V8.66667H8.00016C8.00016 9.77127 7.10476 10.6667 6.00016 10.6667C4.8956 10.6667 4.00016 9.77127 4.00016 8.66667C4.00016 7.56207 4.8956 6.66667 6.00016 6.66667ZM1.3335 2H14.6668V3.33333H1.3335V2Z" fill="currentColor"/>
    </svg>
  )
}
