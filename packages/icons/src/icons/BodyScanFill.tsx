import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BodyScanFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 10.6668V13.3335H5.3335V14.6668H1.3335V10.6668H2.66683ZM14.6668 10.6668V14.6668H10.6668V13.3335H13.3335V10.6668H14.6668ZM5.00016 4.66683C5.00016 6.32368 6.34331 7.66683 8.00016 7.66683C9.65703 7.66683 11.0002 6.32368 11.0002 4.66683H12.3335C12.3335 6.33836 11.3871 7.78883 10.0009 8.51163L10.0002 12.6668H6.00016L6.00011 8.51196C4.61354 7.7893 3.66683 6.33862 3.66683 4.66683H5.00016ZM8.00016 3.3335C8.92063 3.3335 9.66683 4.07969 9.66683 5.00016C9.66683 5.92064 8.92063 6.66683 8.00016 6.66683C7.0797 6.66683 6.3335 5.92064 6.3335 5.00016C6.3335 4.07969 7.0797 3.3335 8.00016 3.3335ZM5.3335 1.3335V2.66683L2.66683 2.66616V5.3335H1.3335V1.3335H5.3335ZM14.6668 1.3335V5.3335H13.3335V2.66683H10.6668V1.3335H14.6668Z" fill="currentColor"/>
    </svg>
  )
}
