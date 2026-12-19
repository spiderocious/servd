import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlightLandLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.966 9.92551C13.8231 10.459 13.2747 10.7756 12.7413 10.6326L2.29686 7.83404C2.00137 7.75491 1.79769 7.48477 1.80283 7.17891L1.86343 3.57681L2.82936 3.83563L3.43928 6.06961L6.83614 6.97977L6.58986 1.39233L7.87774 1.73743L9.75127 7.76091L13.2589 8.70077C13.7923 8.84371 14.1089 9.39204 13.966 9.92551ZM2.66672 12.6667H13.3334V14H2.66672V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
