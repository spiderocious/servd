import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AedElectrodesFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2C4.96515 2 4.66667 2.29848 4.66667 2.66667V4.66667H2.66667C2.29848 4.66667 2 4.96515 2 5.33333V13.3333C2 13.7015 2.29848 14 2.66667 14H6V15.3333H7.33333V14H10.6667C11.0349 14 11.3333 13.7015 11.3333 13.3333V11.3333H13.3333C13.7015 11.3333 14 11.0349 14 10.6667V2.66667C14 2.29848 13.7015 2 13.3333 2H5.33333ZM11.3333 10V5.33333C11.3333 4.96515 11.0349 4.66667 10.6667 4.66667H6V3.33333H12.6667V10H11.3333Z" fill="currentColor"/>
    </svg>
  )
}
