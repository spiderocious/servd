import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CopperDiamondLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00179C1.33643 4.31993 4.3212 1.33516 8.00311 1.33516C11.685 1.33516 14.6698 4.31993 14.6698 8.00179C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 13.3351C10.9486 13.3351 13.3364 10.9473 13.3364 8.00179C13.3364 5.05631 10.9486 2.66849 8.00311 2.66849C5.05757 2.66849 2.66976 5.05631 2.66976 8.00179C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351ZM6.00309 5.33516H10.0031L11.6698 7.66846L8.00257 11.3351L4.33643 7.66846L6.00309 5.33516ZM6.68977 6.66846L6.07643 7.52846L8.00257 9.45513L9.92977 7.52846L9.31644 6.66846H6.68977Z" fill="currentColor"/>
    </svg>
  )
}
