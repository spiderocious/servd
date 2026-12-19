import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ZoomInFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0208 11.078L14.876 13.9332L13.9332 14.876L11.078 12.0208C10.0514 12.8422 8.7495 13.3335 7.3335 13.3335C4.0215 13.3335 1.3335 10.6455 1.3335 7.3335C1.3335 4.0215 4.0215 1.3335 7.3335 1.3335C10.6455 1.3335 13.3335 4.0215 13.3335 7.3335C13.3335 8.7495 12.8422 10.0514 12.0208 11.078ZM6.66683 6.66683H4.66683V8.00016H6.66683V10.0002H8.00016V8.00016H10.0002V6.66683H8.00016V4.66683H6.66683V6.66683Z" fill="currentColor"/>
    </svg>
  )
}
