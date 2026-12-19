import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.21879 7.33327H13.3332V8.6666H5.21879L8.79477 12.2425L7.85197 13.1853L2.6665 7.99993L7.85197 2.81445L8.79477 3.75726L5.21879 7.33327Z" fill="currentColor"/>
    </svg>
  )
}
