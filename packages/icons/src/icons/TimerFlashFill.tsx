import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TimerFlashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.25487 3.97857C5.28133 3.15748 6.58333 2.6665 8 2.6665C9.41667 2.6665 10.7187 3.15748 11.7451 3.97857L12.7141 3.00965L13.6569 3.95246L12.6879 4.92138C13.509 5.94783 14 7.24984 14 8.6665C14 11.9802 11.3137 14.6665 8 14.6665C4.68629 14.6665 2 11.9802 2 8.6665C2 7.24984 2.49098 5.94783 3.31207 4.92138L2.34315 3.95246L3.28595 3.00965L4.25487 3.97857ZM8.66667 7.99984V4.99664L5.33333 9.33317H7.33333V12.3332L10.6667 7.99984H8.66667ZM5.33333 0.666504H10.6667V1.99984H5.33333V0.666504Z" fill="currentColor"/>
    </svg>
  )
}
