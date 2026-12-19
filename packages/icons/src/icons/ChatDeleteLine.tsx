import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatDeleteLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.3032 12.6667L1.3335 15V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V12C14.6668 12.3682 14.3684 12.6667 14.0002 12.6667H4.3032ZM2.66683 12.2567L3.84204 11.3333H13.3335V3.33333H2.66683V12.2567ZM8.94296 7.33333L10.5929 8.98327L9.6501 9.92607L8.00016 8.27613L6.35025 9.92607L5.40744 8.98327L7.05736 7.33333L5.40744 5.68342L6.35025 4.74061L8.00016 6.39053L9.6501 4.74061L10.5929 5.68342L8.94296 7.33333Z" fill="currentColor"/>
    </svg>
  )
}
