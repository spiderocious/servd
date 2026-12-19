import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PagesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3682 2 14V5.33331H14V14C14 14.3682 13.7015 14.6666 13.3333 14.6666ZM14 3.99998H2V1.99998C2 1.63179 2.29848 1.33331 2.66667 1.33331H13.3333C13.7015 1.33331 14 1.63179 14 1.99998V3.99998ZM4.66667 7.33331V9.99998H7.33333V7.33331H4.66667ZM4.66667 11.3333V12.6666H11.3333V11.3333H4.66667ZM8.66667 7.99998V9.33331H11.3333V7.99998H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
