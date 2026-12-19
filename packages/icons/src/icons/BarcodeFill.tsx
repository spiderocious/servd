import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BarcodeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66663H2.66683V13.3333H1.3335V2.66663ZM4.00016 2.66663H5.3335V13.3333H4.00016V2.66663ZM6.00016 2.66663H8.00016V13.3333H6.00016V2.66663ZM8.66683 2.66663H10.0002V13.3333H8.66683V2.66663ZM10.6668 2.66663H12.0002V13.3333H10.6668V2.66663ZM12.6668 2.66663H14.6668V13.3333H12.6668V2.66663Z" fill="currentColor"/>
    </svg>
  )
}
