import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HealthBookFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 1.33337C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H4C3.63181 14.6667 3.33333 14.3682 3.33333 14V12.6667H2V11.3334H3.33333V10H2V8.66671H3.33333V7.33337H2V6.00004H3.33333V4.66671H2V3.33337H3.33333V2.00004C3.33333 1.63185 3.63181 1.33337 4 1.33337H13.3333ZM9.33333 5.33337H8V7.33337H6V8.66671H7.99933L8 10.6667H9.33333L9.33267 8.66671H11.3333V7.33337H9.33333V5.33337Z" fill="currentColor"/>
    </svg>
  )
}
