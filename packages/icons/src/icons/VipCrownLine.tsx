import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VipCrownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33643 12.6667H14.6698V14H1.33643V12.6667ZM1.33643 3.33334L4.66976 5.66668L8.00311 1.33334L11.3364 5.66668L14.6698 3.33334V11.3333H1.33643V3.33334ZM2.66976 5.89422V10H13.3364V5.89422L11.0568 7.48994L8.00311 3.52017L4.94941 7.48994L2.66976 5.89422Z" fill="currentColor"/>
    </svg>
  )
}
