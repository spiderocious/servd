import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AuctionLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33644 13.3352V14.6685H1.33643V13.3352H9.33644ZM9.72697 0.459396L14.9124 5.64485L13.9696 6.58765L13.2625 6.35195L11.6126 8.00187L15.3838 11.7731L14.441 12.7159L10.6698 8.94467L9.06697 10.5475L9.25557 11.3017L8.31271 12.2445L3.12729 7.05907L4.0701 6.11625L4.82435 6.30481L9.01984 2.10931L8.78417 1.40221L9.72697 0.459396ZM10.1984 2.81642L5.48431 7.53047L7.84131 9.88747L12.5554 5.17344L10.1984 2.81642Z" fill="currentColor"/>
    </svg>
  )
}
