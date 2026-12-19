import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PentagonLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.0001 2.02021L13.6871 6.15207L11.5148 12.8375H4.48531L2.31306 6.15207L8.0001 2.02021ZM15.1647 5.67196L8.0001 0.466553L0.835449 5.67196L3.57209 14.0945H12.428L15.1647 5.67196Z" fill="currentColor"/>
    </svg>
  )
}
