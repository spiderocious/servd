import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LayoutHorizontalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 12.6667H12.6667V3.33333H3.33333V12.6667ZM2 2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667ZM4.66667 6H11.3333V4.66667H4.66667V6ZM11.3333 8.66667H4.66667V7.33333H11.3333V8.66667ZM4.66667 11.3333H11.3333V10H4.66667V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
