import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ComputerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 10.6667H13.3335V3.33333H2.66683V10.6667ZM8.66683 12V13.3333H11.3335V14.6667H4.66683V13.3333H7.3335V12H1.9947C1.62953 12 1.3335 11.7007 1.3335 11.3283V2.67165C1.3335 2.30071 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29928 14.6668 2.67165V11.3283C14.6668 11.6993 14.3633 12 14.0056 12H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
