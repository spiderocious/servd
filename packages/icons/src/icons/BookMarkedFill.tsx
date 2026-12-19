import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookMarkedFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 14.6667H4.33333C3.04467 14.6667 2 13.622 2 12.3334V3.33337C2 2.22881 2.89543 1.33337 4 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667ZM12.6667 13.3334V11.3334H4.33333C3.78105 11.3334 3.33333 11.7811 3.33333 12.3334C3.33333 12.8856 3.78105 13.3334 4.33333 13.3334H12.6667ZM6.66667 2.66671V8.00004L9 6.66671L11.3333 8.00004V2.66671H6.66667Z" fill="currentColor"/>
    </svg>
  )
}
