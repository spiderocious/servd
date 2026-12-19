import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Camera2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM8.00016 10C9.10476 10 10.0002 9.1046 10.0002 8C10.0002 6.8954 9.10476 6 8.00016 6C6.89556 6 6.00016 6.8954 6.00016 8C6.00016 9.1046 6.89556 10 8.00016 10ZM8.00016 11.3333C6.15922 11.3333 4.66683 9.84093 4.66683 8C4.66683 6.15905 6.15922 4.66667 8.00016 4.66667C9.8411 4.66667 11.3335 6.15905 11.3335 8C11.3335 9.84093 9.8411 11.3333 8.00016 11.3333ZM11.3335 4H12.6668V5.33333H11.3335V4Z" fill="currentColor"/>
    </svg>
  )
}
