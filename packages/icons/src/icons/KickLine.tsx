import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KickLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 1.33313H7.3334V2.66645H8.66673V1.33313H14V6.66642H12.6667V9.33302H14V14.6664H8.66673V13.3332H7.3334V14.6664H2V1.33313ZM8.66673 11.9998H10.0001V13.3331H12.6667V10.6664H11.3333V9.33309H10V6.6664H11.3333V5.33308H12.6667V2.66646H10.0001V3.99978H8.66673V5.3331H6.00007V2.66646H3.33333V13.3331H6.00007V10.6665H8.66673V11.9998Z" fill="currentColor"/>
    </svg>
  )
}
