import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HardDrive3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.00515 1.91735C3.04685 1.58373 3.33045 1.33337 3.66667 1.33337H12.3333C12.6695 1.33337 12.9531 1.58373 12.9949 1.91735L13.9949 9.91737C13.9983 9.94477 14 9.97237 14 10V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V10C2 9.97237 2.00172 9.94477 2.00515 9.91737L3.00515 1.91735ZM4.25519 2.66671L3.42185 9.33337H12.5781L11.7448 2.66671H4.25519ZM12.6667 10.6667H3.33333V13.3334H12.6667V10.6667ZM10 11.3334H11.3333V12.6667H10V11.3334ZM8.66667 11.3334H7.33333V12.6667H8.66667V11.3334Z" fill="currentColor"/>
    </svg>
  )
}
