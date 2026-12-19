import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PriceTagLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00342 4.66646L7.63363 0.91299C7.85756 0.763704 8.1493 0.763704 8.37323 0.91299L14.0034 4.66646V13.9998C14.0034 14.368 13.705 14.6664 13.3368 14.6664H2.67008C2.3019 14.6664 2.00342 14.368 2.00342 13.9998V4.66646ZM3.33675 5.38004V13.3331H12.6701V5.38004L8.00343 2.26892L3.33675 5.38004ZM8.00343 7.33311C7.26703 7.33311 6.6701 6.73618 6.6701 5.99979C6.6701 5.26341 7.26703 4.66646 8.00343 4.66646C8.73983 4.66646 9.33676 5.26341 9.33676 5.99979C9.33676 6.73618 8.73983 7.33311 8.00343 7.33311Z" fill="currentColor"/>
    </svg>
  )
}
