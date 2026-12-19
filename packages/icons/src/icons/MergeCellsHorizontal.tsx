import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MergeCellsHorizontal({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333ZM7.33333 3.33333H3.33333V7.33267H4.66667V6L6.66667 8L4.66667 10V8.66667H3.33333V12.6667H7.33333V11.3333H8.66667V12.6667H12.6667V8.66667H11.3333V10L9.33333 8L11.3333 6V7.33267H12.6667V3.33333H8.66667V4.66667H7.33333V3.33333ZM8.66667 8.66667V10H7.33333V8.66667H8.66667ZM8.66667 6V7.33333H7.33333V6H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
