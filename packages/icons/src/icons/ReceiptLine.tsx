import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReceiptLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 2.66665L4 1.33331L2 2.66665V12.6666C2 13.7712 2.89543 14.6666 4 14.6666H13.3333C14.4379 14.6666 15.3333 13.7712 15.3333 12.6666V10.6666H14V2.66665L12 1.33331L10 2.66665L8 1.33331L6 2.66665ZM12.6667 10.6666H4.66667V12.6666C4.66667 13.0348 4.36819 13.3333 4 13.3333C3.63181 13.3333 3.33333 13.0348 3.33333 12.6666V3.38023L4 2.93578L6 4.26911L8 2.93578L10 4.26911L12 2.93578L12.6667 3.38023V10.6666ZM13.3333 13.3333H5.88619C5.9599 13.1248 6 12.9004 6 12.6666V12H14V12.6666C14 13.0348 13.7015 13.3333 13.3333 13.3333Z" fill="currentColor"/>
    </svg>
  )
}
