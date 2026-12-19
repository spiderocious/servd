import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DiamondRingLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.31008 0.666672L5.12734 2.44079L6.37069 3.57112C4.03532 4.27108 2.3335 6.43681 2.3335 9.00001C2.3335 12.1296 4.87055 14.6667 8.00016 14.6667C11.1298 14.6667 13.6668 12.1296 13.6668 9.00001C13.6668 6.43683 11.965 4.27112 9.6297 3.57113L10.8731 2.44079L9.6903 0.666672H6.31008ZM8.00016 4.66667C10.3934 4.66667 12.3335 6.60677 12.3335 9.00001C12.3335 11.3933 10.3934 13.3333 8.00016 13.3333C5.60693 13.3333 3.66683 11.3933 3.66683 9.00001C3.66683 6.60677 5.60693 4.66667 8.00016 4.66667ZM6.8731 2.22589L7.02363 2.00001H8.97676L9.12736 2.22589L8.00023 3.25055L6.8731 2.22589Z" fill="currentColor"/>
    </svg>
  )
}
