import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ZoomInLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0208 11.078L14.876 13.9332L13.9332 14.876L11.078 12.0208C10.0514 12.8422 8.7495 13.3335 7.3335 13.3335C4.0215 13.3335 1.3335 10.6455 1.3335 7.3335C1.3335 4.0215 4.0215 1.3335 7.3335 1.3335C10.6455 1.3335 13.3335 4.0215 13.3335 7.3335C13.3335 8.7495 12.8422 10.0514 12.0208 11.078ZM10.6833 10.5834C11.4985 9.74323 12.0002 8.59723 12.0002 7.3335C12.0002 4.75516 9.91183 2.66683 7.3335 2.66683C4.75516 2.66683 2.66683 4.75516 2.66683 7.3335C2.66683 9.91183 4.75516 12.0002 7.3335 12.0002C8.59723 12.0002 9.74323 11.4985 10.5834 10.6833L10.6833 10.5834ZM6.66683 6.66683V4.66683H8.00016V6.66683H10.0002V8.00016H8.00016V10.0002H6.66683V8.00016H4.66683V6.66683H6.66683Z" fill="currentColor"/>
    </svg>
  )
}
