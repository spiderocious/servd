import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TrademarkFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 4V5.33333H4V12H2.66667V5.33333H0V4H6.66667ZM8 4H9.66667L11.6666 7.464L13.6667 4H15.3333V12H14V6.08867L11.6666 10.1307L9.33333 6.09V12H8V4Z" fill="currentColor"/>
    </svg>
  )
}
