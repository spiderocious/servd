import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MacFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 12V13.3333L10.6668 14V14.6667H5.3335L5.33109 14.0024L6.66683 13.3333V12H1.9947C1.62953 12 1.3335 11.7007 1.3335 11.3283V2.67165C1.3335 2.30071 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29928 14.6668 2.67165V11.3283C14.6668 11.6993 14.3633 12 14.0056 12H9.3335ZM2.66683 9.33333V10.6667H13.3335V9.33333H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
