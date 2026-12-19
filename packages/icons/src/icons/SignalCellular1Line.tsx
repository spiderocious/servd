import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalCellular1Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 8.66663H5.3335V14H1.3335V8.66663ZM10.6668 12.6666H14.6668V14H10.6668V12.6666ZM6.00016 12.6666H10.0002V14H6.00016V12.6666ZM2.66683 9.99996V12.6666H4.00016V9.99996H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
