import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArticleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667ZM4.66667 4.00004V6.66671H7.33333V4.00004H4.66667ZM4.66667 8.00004V9.33337H11.3333V8.00004H4.66667ZM4.66667 10.6667V12H11.3333V10.6667H4.66667ZM8.66667 4.66671V6.00004H11.3333V4.66671H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
