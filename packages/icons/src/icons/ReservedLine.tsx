import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ReservedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 10V12.6667H10.6667V14H5.33333V12.6667H7.33333V10H2.66667C2.29848 10 2 9.70153 2 9.33333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V9.33333C14 9.70153 13.7015 10 13.3333 10H8.66667ZM3.33333 8.66667H12.6667V3.33333H3.33333V8.66667ZM5.33333 5.33333H10.6667V6.66667H5.33333V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
