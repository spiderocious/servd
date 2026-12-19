import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SplitCellsVertical({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333ZM12.6667 3.33333H3.33333V7.33267L6 7.33333V8.66667H3.33333V12.6667H12.6667V8.66667H10V7.33333L12.6667 7.33267V3.33333ZM8 4L10 6H8.66667V10H10L8 12L6 10H7.33333V6H6L8 4Z" fill="currentColor"/>
    </svg>
  )
}
