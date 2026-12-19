import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProfileLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0056 2C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056ZM13.3335 3.33333H2.66683V12.6667H13.3335V3.33333ZM12.0002 10V11.3333H4.00016V10H12.0002ZM8.00016 4.66667V8.66667H4.00016V4.66667H8.00016ZM12.0002 7.33333V8.66667H9.3335V7.33333H12.0002ZM6.66683 6H5.3335V7.33333H6.66683V6ZM12.0002 4.66667V6H9.3335V4.66667H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
