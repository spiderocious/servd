import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AedElectrodesLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 2.66667C4.66667 2.29848 4.96515 2 5.33333 2H13.3333C13.7015 2 14 2.29848 14 2.66667V10.6667C14 11.0349 13.7015 11.3333 13.3333 11.3333H11.3333V13.3333C11.3333 13.7015 11.0349 14 10.6667 14H7.33333V15.3333H6V14H2.66667C2.29848 14 2 13.7015 2 13.3333V5.33333C2 4.96515 2.29848 4.66667 2.66667 4.66667H4.66667V2.66667ZM12.6667 10V3.33333H6V4.66667H10.6667C11.0349 4.66667 11.3333 4.96515 11.3333 5.33333V10H12.6667ZM3.33333 6V12.6667H10V6H3.33333Z" fill="currentColor"/>
    </svg>
  )
}
