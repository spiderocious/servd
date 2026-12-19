import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TrophyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66994 11.2939V12.6685H12.0033V14.0018H4.00326V12.6685H7.3366V11.2939C4.70572 10.9659 2.66992 8.7216 2.66992 6.00183V2.00183H13.3366V6.00183C13.3366 8.7216 11.3008 10.9659 8.66994 11.2939ZM4.00326 3.33516V6.00183C4.00326 8.211 5.79412 10.0018 8.00327 10.0018C10.2124 10.0018 12.0033 8.211 12.0033 6.00183V3.33516H4.00326ZM0.669922 3.33516H2.00326V6.00183H0.669922V3.33516ZM14.0033 3.33516H15.3366V6.00183H14.0033V3.33516Z" fill="currentColor"/>
    </svg>
  )
}
