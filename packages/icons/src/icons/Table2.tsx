import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Table2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 6.66667V9.33333H12.6667V6.66667H8.66667ZM7.33333 6.66667H3.33333V9.33333H7.33333V6.66667ZM8.66667 12.6667H12.6667V10.6667H8.66667V12.6667ZM7.33333 12.6667V10.6667H3.33333V12.6667H7.33333ZM8.66667 3.33333V5.33333H12.6667V3.33333H8.66667ZM7.33333 3.33333H3.33333V5.33333H7.33333V3.33333ZM2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2Z" fill="currentColor"/>
    </svg>
  )
}
