import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ParentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 7.3335C3.00998 7.3335 1.66683 5.99035 1.66683 4.3335C1.66683 2.67664 3.00998 1.3335 4.66683 1.3335C6.32368 1.3335 7.66683 2.67664 7.66683 4.3335C7.66683 5.99035 6.32368 7.3335 4.66683 7.3335ZM11.6668 10.0002C10.1941 10.0002 9.00016 8.80623 9.00016 7.3335C9.00016 5.86074 10.1941 4.66683 11.6668 4.66683C13.1396 4.66683 14.3335 5.86074 14.3335 7.3335C14.3335 8.80623 13.1396 10.0002 11.6668 10.0002ZM11.6668 10.6668C13.3237 10.6668 14.6668 12.01 14.6668 13.6668V14.0002H8.66683V13.6668C8.66683 12.01 10.01 10.6668 11.6668 10.6668ZM4.66683 8.00016C6.50778 8.00016 8.00016 9.49256 8.00016 11.3335V14.0002H1.3335V11.3335C1.3335 9.49256 2.82588 8.00016 4.66683 8.00016Z" fill="currentColor"/>
    </svg>
  )
}
