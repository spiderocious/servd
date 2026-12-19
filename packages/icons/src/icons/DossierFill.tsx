import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DossierFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 1.33337V2.66671H13.3333C13.7015 2.66671 14 2.96519 14 3.33337V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V3.33337C2 2.96519 2.29848 2.66671 2.66667 2.66671H4.66667V1.33337H11.3333ZM8.66667 7.33337H7.33333V8.66671H6V10H7.33267L7.33333 11.3334H8.66667L8.666 10H10V8.66671H8.66667V7.33337ZM10 2.66671H6V4.00004H10V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
