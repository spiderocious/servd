import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DossierLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 1.33337V2.66671H13.3333C13.7015 2.66671 14 2.96519 14 3.33337V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V3.33337C2 2.96519 2.29848 2.66671 2.66667 2.66671H4.66667V1.33337H11.3333ZM4.66667 4.00004H3.33333V13.3334H12.6667V4.00004H11.3333V5.33337H4.66667V4.00004ZM8.66667 7.33337V8.66671H10V10H8.666L8.66667 11.3334H7.33333L7.33267 10H6V8.66671H7.33333V7.33337H8.66667ZM10 2.66671H6V4.00004H10V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
