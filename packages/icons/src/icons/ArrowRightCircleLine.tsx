import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 7.3335V5.3335L10.6668 8.00016L8.00016 10.6668V8.66683H5.3335V7.3335H8.00016ZM8.00016 1.3335C11.6802 1.3335 14.6668 4.32016 14.6668 8.00016C14.6668 11.6802 11.6802 14.6668 8.00016 14.6668C4.32016 14.6668 1.3335 11.6802 1.3335 8.00016C1.3335 4.32016 4.32016 1.3335 8.00016 1.3335ZM8.00016 13.3335C10.9468 13.3335 13.3335 10.9468 13.3335 8.00016C13.3335 5.0535 10.9468 2.66683 8.00016 2.66683C5.0535 2.66683 2.66683 5.0535 2.66683 8.00016C2.66683 10.9468 5.0535 13.3335 8.00016 13.3335Z" fill="currentColor"/>
    </svg>
  )
}
