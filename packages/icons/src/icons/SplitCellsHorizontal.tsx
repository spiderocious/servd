import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SplitCellsHorizontal({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333ZM7.33333 3.33333H3.33333V12.6667H7.33333V10H8.66667V12.6667H12.6667V3.33333H8.66667V6H7.33333V3.33333ZM10 6L12 8L10 10V8.66667H6V10L4 8L6 6V7.33333H10V6Z" fill="currentColor"/>
    </svg>
  )
}
