import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666ZM8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333ZM7.08143 5.60964L10.334 7.77805C10.4566 7.85972 10.4897 8.02532 10.408 8.14785C10.3884 8.17712 10.3633 8.20225 10.334 8.22178L7.08143 10.3902C6.9589 10.4719 6.7933 10.4388 6.71163 10.3163C6.68243 10.2725 6.66683 10.221 6.66683 10.1683V5.83152C6.66683 5.68425 6.78623 5.56486 6.9335 5.56486C6.98616 5.56486 7.03763 5.58044 7.08143 5.60964Z" fill="currentColor"/>
    </svg>
  )
}
