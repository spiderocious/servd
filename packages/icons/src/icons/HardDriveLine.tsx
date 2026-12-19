import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HardDriveLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 7.29211C5.74581 6.99131 7.65793 5.07919 7.95873 2.66671H3.33333V7.29211ZM3.33333 8.63377V13.3334H12.6667V2.66671H9.3004C8.98773 5.81632 6.48295 8.32111 3.33333 8.63377ZM2.66667 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337ZM10 10.6667H11.3333V12H10V10.6667Z" fill="currentColor"/>
    </svg>
  )
}
