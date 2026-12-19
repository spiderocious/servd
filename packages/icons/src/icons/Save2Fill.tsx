import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Save2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 2H11.3333L13.8047 4.47141C13.9297 4.59643 14 4.766 14 4.94281V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2ZM8 12C9.1046 12 10 11.1046 10 10C10 8.8954 9.1046 8 8 8C6.8954 8 6 8.8954 6 10C6 11.1046 6.8954 12 8 12ZM3.33333 3.33333V6H10V3.33333H3.33333Z" fill="currentColor"/>
    </svg>
  )
}
