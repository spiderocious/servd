import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReceiptFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 2.66665L4 1.33331L2 2.66665V10.6666V12.6666C2 13.7712 2.89543 14.6666 4 14.6666H13.3333C14.4379 14.6666 15.3333 13.7712 15.3333 12.6666V11.3333H4.66667V12.6666C4.66667 13.0348 4.36819 13.3333 4 13.3333C3.63181 13.3333 3.33333 13.0348 3.33333 12.6666V9.99998H14V2.66665L12 1.33331L10 2.66665L8 1.33331L6 2.66665Z" fill="currentColor"/>
    </svg>
  )
}
