import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Slideshow4Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.4473 2.00008C5.72186 1.22329 6.46268 0.666748 7.3335 0.666748H8.66683C9.53763 0.666748 10.2785 1.22329 10.553 2.00008H14.0002C14.3684 2.00008 14.6668 2.29856 14.6668 2.66675V13.3334C14.6668 13.7016 14.3684 14.0001 14.0002 14.0001H2.00016C1.63198 14.0001 1.3335 13.7016 1.3335 13.3334V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H5.4473ZM6.66683 6.00008V10.0001L10.0002 8.00008L6.66683 6.00008ZM7.3335 2.00008C6.9653 2.00008 6.66683 2.29856 6.66683 2.66675C6.66683 3.03493 6.9653 3.33341 7.3335 3.33341H8.66683C9.03503 3.33341 9.3335 3.03493 9.3335 2.66675C9.3335 2.29856 9.03503 2.00008 8.66683 2.00008H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
