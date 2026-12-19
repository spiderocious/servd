import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BatteryLowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 3.33337H12.6668C13.035 3.33337 13.3335 3.63185 13.3335 4.00004V12C13.3335 12.3682 13.035 12.6667 12.6668 12.6667H2.00016C1.63198 12.6667 1.3335 12.3682 1.3335 12V4.00004C1.3335 3.63185 1.63198 3.33337 2.00016 3.33337ZM3.3335 5.33337V10.6667H6.00016V5.33337H3.3335ZM14.0002 6.00004H15.3335V10H14.0002V6.00004Z" fill="currentColor"/>
    </svg>
  )
}
