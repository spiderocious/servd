import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BarcodeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66663H2.66683V13.3333H1.3335V2.66663ZM4.00016 2.66663H4.66683V13.3333H4.00016V2.66663ZM5.3335 2.66663H6.66683V13.3333H5.3335V2.66663ZM7.3335 2.66663H8.66683V13.3333H7.3335V2.66663ZM9.3335 2.66663H10.6668V13.3333H9.3335V2.66663ZM11.3335 2.66663H12.0002V13.3333H11.3335V2.66663ZM12.6668 2.66663H14.6668V13.3333H12.6668V2.66663Z" fill="currentColor"/>
    </svg>
  )
}
