import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DashboardGauge2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#dashboardgauge2line__clip0_6117_23886)">
      <path d="M8 12.2778L10.4444 8" strokeWidth="1.33333" stroke="currentColor"/>
      <path d="M12.7534 5.07998C14.0141 6.34064 14.7223 8.05045 14.7223 9.83331C14.7223 10.6779 14.5634 11.506 14.2621 12.2778H1.73803C1.43675 11.506 1.27783 10.6779 1.27783 9.83331C1.27783 8.05045 1.98607 6.34064 3.24673 5.07998C4.50739 3.81932 6.21721 3.11108 8.00005 3.11108C9.78291 3.11108 11.4927 3.81932 12.7534 5.07998Z" strokeWidth="1.33333" stroke="currentColor"/>
      </g>
      <defs>
      <clipPath id="dashboardgauge2line__clip0_6117_23886">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
