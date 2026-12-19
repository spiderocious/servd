import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyRupeeCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 8.00001C13.3335 5.05449 10.9457 2.66668 8.00016 2.66668C5.05464 2.66668 2.66683 5.05449 2.66683 8.00001C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 8.00001ZM14.6668 8.00001C14.6668 11.6819 11.682 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00001C1.3335 4.31811 4.31826 1.33334 8.00016 1.33334C11.682 1.33334 14.6668 4.31811 14.6668 8.00001ZM9.00036 5.33334C9.2187 5.62405 9.37516 5.9639 9.45016 6.33334H10.6668V7.33334H9.45016C9.2185 8.47448 8.20963 9.33334 7.00016 9.33334H6.87396L9.3537 11.8131L8.64663 12.5202L5.3335 9.20714V8.33334H7.00016C7.6533 8.33334 8.2089 7.91594 8.41483 7.33334H5.3335V6.33334H8.41483C8.2089 5.75075 7.6533 5.33334 7.00016 5.33334H5.3335V4.33334H10.6668V5.33334H9.00036Z" fill="currentColor"/>
    </svg>
  )
}
