import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Layout2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 2V14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H7.33333ZM14 8.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H8.66667V8.66667H14ZM13.3333 2C13.7015 2 14 2.29848 14 2.66667V7.33333H8.66667V2H13.3333Z" fill="currentColor"/>
    </svg>
  )
}
