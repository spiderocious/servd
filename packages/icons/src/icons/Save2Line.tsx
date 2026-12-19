import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Save2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 3.33333V12.6667H12.6667V5.21895L10.7811 3.33333H3.33333ZM2.66667 2H11.3333L13.8047 4.47141C13.9297 4.59643 14 4.766 14 4.94281V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2ZM8 12C6.8954 12 6 11.1046 6 10C6 8.8954 6.8954 8 8 8C9.1046 8 10 8.8954 10 10C10 11.1046 9.1046 12 8 12ZM4 4H10V6.66667H4V4Z" fill="currentColor"/>
    </svg>
  )
}
