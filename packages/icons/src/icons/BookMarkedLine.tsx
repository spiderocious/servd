import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookMarkedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 12.3334V3.33337C2 2.22881 2.89543 1.33337 4 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H4.33333C3.04467 14.6667 2 13.622 2 12.3334ZM12.6667 13.3334V11.3334H4.33333C3.78105 11.3334 3.33333 11.7811 3.33333 12.3334C3.33333 12.8856 3.78105 13.3334 4.33333 13.3334H12.6667ZM6.66667 2.66671H4C3.63181 2.66671 3.33333 2.96519 3.33333 3.33337V10.2246C3.63642 10.0806 3.97547 10 4.33333 10H12.6667V2.66671H11.3333V8.00004L9 6.66671L6.66667 8.00004V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
