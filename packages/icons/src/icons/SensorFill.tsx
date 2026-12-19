import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SensorFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 5.33337V6.66671H12.0002V5.33337H10.0002V1.33337H11.3335V4.00004H14.6668V5.33337H13.3335V13.3334C13.3335 13.7016 13.035 14 12.6668 14H3.3335C2.96531 14 2.66683 13.7016 2.66683 13.3334V5.33337H1.3335V4.00004H4.66683V1.33337H6.00016V5.33337H4.00016ZM8.66683 1.33337V5.33337H7.3335V1.33337H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
