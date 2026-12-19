import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProfileFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM4.00016 10V11.3333H12.0002V10H4.00016ZM4.00016 4.66667V8.66667H8.00016V4.66667H4.00016ZM9.3335 4.66667V6H12.0002V4.66667H9.3335ZM9.3335 7.33333V8.66667H12.0002V7.33333H9.3335ZM5.3335 6H6.66683V7.33333H5.3335V6Z" fill="currentColor"/>
    </svg>
  )
}
