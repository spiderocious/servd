import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DragMoveFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668L5.3335 12.0002H10.6668L8.00016 14.6668ZM8.00016 1.3335L10.6668 4.00016H5.3335L8.00016 1.3335ZM8.00016 9.3335C7.26376 9.3335 6.66683 8.73656 6.66683 8.00016C6.66683 7.26376 7.26376 6.66683 8.00016 6.66683C8.73656 6.66683 9.3335 7.26376 9.3335 8.00016C9.3335 8.73656 8.73656 9.3335 8.00016 9.3335ZM1.3335 8.00016L4.00016 5.3335V10.6668L1.3335 8.00016ZM14.6668 8.00016L12.0002 10.6668V5.3335L14.6668 8.00016Z" fill="currentColor"/>
    </svg>
  )
}
