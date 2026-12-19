import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PaintBrushLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 3.33114V5.33114H12.6667V3.33114H3.33333ZM2.66667 1.9978H13.3333C13.7015 1.9978 14 2.29628 14 2.66447V5.9978C14 6.366 13.7015 6.66447 13.3333 6.66447H2.66667C2.29848 6.66447 2 6.366 2 5.9978V2.66447C2 2.29628 2.29848 1.9978 2.66667 1.9978ZM4 7.9978H8C8.3682 7.9978 8.66667 8.29627 8.66667 8.66447V10.6645H9.33333V14.6645H6.66667V10.6645H7.33333V9.33114H3.33333C2.96515 9.33114 2.66667 9.03267 2.66667 8.66447V7.33114H4V7.9978ZM11.8215 9.1526L13 7.97414L14.1785 9.1526C14.8294 9.80347 14.8294 10.8588 14.1785 11.5097C13.5277 12.1605 12.4723 12.1605 11.8215 11.5097C11.1706 10.8588 11.1706 9.80347 11.8215 9.1526Z" fill="currentColor"/>
    </svg>
  )
}
