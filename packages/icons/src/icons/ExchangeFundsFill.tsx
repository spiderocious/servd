import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExchangeFundsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.58539 3.00889C4.7616 1.96741 6.30851 1.33516 8.00311 1.33516C11.685 1.33516 14.6698 4.31993 14.6698 8.00179C14.6698 9.41846 14.2279 10.7319 13.4745 11.8118L11.6698 8.00179H13.3364C13.3364 5.05631 10.9486 2.66849 8.00311 2.66849C6.50689 2.66849 5.15459 3.2846 4.18605 4.27695L3.58539 3.00889ZM12.4208 12.9947C11.2446 14.0363 9.69771 14.6685 8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00179C1.33643 6.58519 1.77829 5.27177 2.53169 4.19183L4.33643 8.00179H2.66976C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351C9.49931 13.3351 10.8516 12.7191 11.8201 11.7267L12.4208 12.9947ZM8.94591 9.88746L7.06031 8.00179L5.17467 9.88746L4.23186 8.94466L7.06031 6.11621L8.94591 8.00179L10.8315 6.11621L11.7743 7.05899L8.94591 9.88746Z" fill="currentColor"/>
    </svg>
  )
}
