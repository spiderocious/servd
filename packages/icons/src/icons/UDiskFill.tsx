import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UDiskFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 8.00004H13.3333C13.7015 8.00004 14 8.29851 14 8.66671V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V8.66671C2 8.29851 2.29848 8.00004 2.66667 8.00004ZM3.33333 1.33337H12.6667V6.66671H3.33333V1.33337ZM6 3.33337V4.66671H7.33333V3.33337H6ZM8.66667 3.33337V4.66671H10V3.33337H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
