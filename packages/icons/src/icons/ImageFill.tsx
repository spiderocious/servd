import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 3.33333H2.66683V12.6667L8.8617 6.47099C9.12203 6.21063 9.5441 6.21061 9.8045 6.47094L13.3335 10.0069V3.33333ZM1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM5.3335 7.33333C4.59712 7.33333 4.00016 6.7364 4.00016 6C4.00016 5.26362 4.59712 4.66667 5.3335 4.66667C6.06988 4.66667 6.66683 5.26362 6.66683 6C6.66683 6.7364 6.06988 7.33333 5.3335 7.33333Z" fill="currentColor"/>
    </svg>
  )
}
