import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FundsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.60081 11.9091L5.20817 9.30173L7.09377 11.1873L10.1412 8.13993L11.3364 9.3352V6.00187H8.00311L9.19837 7.19713L7.09377 9.30173L5.20817 7.41607L1.91092 10.7133C1.54168 9.88493 1.33643 8.9674 1.33643 8.00187C1.33643 4.31997 4.3212 1.33521 8.00311 1.33521C11.685 1.33521 14.6698 4.31997 14.6698 8.00187C14.6698 11.6838 11.685 14.6685 8.00311 14.6685C5.78061 14.6685 3.81213 13.581 2.60081 11.9091Z" fill="currentColor"/>
    </svg>
  )
}
