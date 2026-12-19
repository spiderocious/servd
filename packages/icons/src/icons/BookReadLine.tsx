import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookReadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM7.3335 3.33333H2.66683V12.6667H7.3335V3.33333ZM8.66683 3.33333V12.6667H13.3335V3.33333H8.66683ZM9.3335 4.66667H12.6668V6H9.3335V4.66667ZM9.3335 6.66667H12.6668V8H9.3335V6.66667Z" fill="currentColor"/>
    </svg>
  )
}
