import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ServerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V7.33333H2V2.66667C2 2.29848 2.29848 2 2.66667 2ZM2 8.66667H14V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V8.66667ZM4.66667 10.6667V12H6.66667V10.6667H4.66667ZM4.66667 4V5.33333H6.66667V4H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
