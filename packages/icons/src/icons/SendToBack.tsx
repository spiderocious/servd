import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SendToBack({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 2C7.70153 2 8 2.29848 8 2.66667V4H11.3333C11.7015 4 12 4.29848 12 4.66667V8H13.3333C13.7015 8 14 8.29847 14 8.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H8.66667C8.29847 14 8 13.7015 8 13.3333V12H4.66667C4.29848 12 4 11.7015 4 11.3333V8H2.66667C2.29848 8 2 7.70153 2 7.33333V2.66667C2 2.29848 2.29848 2 2.66667 2H7.33333ZM10.6667 5.33333H8V7.33333C8 7.70153 7.70153 8 7.33333 8H5.33333V10.6667H8V8.66667C8 8.29847 8.29847 8 8.66667 8H10.6667V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
