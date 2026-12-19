import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HardDrive3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.66667 1.33337C3.33045 1.33337 3.04685 1.58373 3.00515 1.91735L2.00515 9.91737C2.00172 9.94477 2 9.97237 2 10V14C2 14.3682 2.29848 14.6667 2.66667 14.6667H13.3333C13.7015 14.6667 14 14.3682 14 14V10C14 9.97237 13.9983 9.94477 13.9949 9.91737L12.9949 1.91735C12.9531 1.58373 12.6695 1.33337 12.3333 1.33337H3.66667ZM3.33333 10.6667H12.6667V13.3334H3.33333V10.6667ZM10 11.3334H11.3333V12.6667H10V11.3334ZM8.66667 11.3334H7.33333V12.6667H8.66667V11.3334Z" fill="currentColor"/>
    </svg>
  )
}
