import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SendBackward({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 2C9.70153 2 10 2.29848 10 2.66667V6H13.3333C13.7015 6 14 6.29848 14 6.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H6.66667C6.29848 14 6 13.7015 6 13.3333V10H2.66667C2.29848 10 2 9.70153 2 9.33333V2.66667C2 2.29848 2.29848 2 2.66667 2H9.33333ZM8.66667 3.33333H3.33333V8.66667H6V6.66667C6 6.29848 6.29848 6 6.66667 6H8.66667V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
