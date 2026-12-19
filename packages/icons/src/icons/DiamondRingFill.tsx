import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DiamondRingFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.6903 0.666672H6.31003L5.12728 2.44079L6.37065 3.57113C4.0353 4.27111 2.3335 6.43682 2.3335 9.00001C2.3335 12.1296 4.87055 14.6667 8.00016 14.6667C11.1298 14.6667 13.6668 12.1296 13.6668 9.00001C13.6668 6.43681 11.965 4.27109 9.62963 3.57113L10.873 2.44079L9.6903 0.666672ZM8.00016 4.66667C10.3934 4.66667 12.3335 6.60677 12.3335 9.00001C12.3335 11.3933 10.3934 13.3333 8.00016 13.3333C5.60693 13.3333 3.66683 11.3933 3.66683 9.00001C3.66683 6.60677 5.60693 4.66667 8.00016 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
