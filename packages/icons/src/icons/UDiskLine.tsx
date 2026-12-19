import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UDiskLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 8.00004H3.33333V13.3334H12.6667V8.00004ZM3.33333 6.66671V1.33337H12.6667V6.66671H13.3333C13.7015 6.66671 14 6.96517 14 7.33337V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V7.33337C2 6.96517 2.29848 6.66671 2.66667 6.66671H3.33333ZM4.66667 6.66671H11.3333V2.66671H4.66667V6.66671ZM6 4.00004H7.33333V5.33337H6V4.00004ZM8.66667 4.00004H10V5.33337H8.66667V4.00004Z" fill="currentColor"/>
    </svg>
  )
}
