import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PagesLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 5.33331V13.3333H12.6667V5.33331H3.33333ZM3.33333 3.99998H12.6667V2.66665H3.33333V3.99998ZM13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3682 2 14V1.99998C2 1.63179 2.29848 1.33331 2.66667 1.33331H13.3333C13.7015 1.33331 14 1.63179 14 1.99998V14C14 14.3682 13.7015 14.6666 13.3333 14.6666ZM4.66667 6.66665H7.33333V9.33331H4.66667V6.66665ZM4.66667 10.6666H11.3333V12H4.66667V10.6666ZM8.66667 7.33331H11.3333V8.66665H8.66667V7.33331Z" fill="currentColor"/>
    </svg>
  )
}
