import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CopperDiamondFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00179C1.33643 4.31993 4.3212 1.33516 8.00311 1.33516C11.685 1.33516 14.6698 4.31993 14.6698 8.00179C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM6.33643 6.00183L4.66976 7.66846L8.00257 11.0018L11.3364 7.66846L9.66977 6.00183H6.33643Z" fill="currentColor"/>
    </svg>
  )
}
