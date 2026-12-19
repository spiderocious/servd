import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MistLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 2.6665H5.3335V3.99984H2.66683V2.6665ZM10.6668 12.6665H13.3335V13.9998H10.6668V12.6665ZM1.3335 5.99984H4.66683V7.33317H1.3335V5.99984ZM6.00016 5.99984H8.00016V7.33317H6.00016V5.99984ZM9.3335 5.99984H13.3335V7.33317H9.3335V5.99984ZM2.66683 9.33317H6.66683V10.6665H2.66683V9.33317ZM8.00016 9.33317H10.0002V10.6665H8.00016V9.33317ZM11.3335 9.33317H14.6668V10.6665H11.3335V9.33317ZM6.66683 2.6665H14.6668V3.99984H6.66683V2.6665ZM1.3335 12.6665H9.3335V13.9998H1.3335V12.6665Z" fill="currentColor"/>
    </svg>
  )
}
