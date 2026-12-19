import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BatteryShareFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 1.33337C9.7017 1.33337 10.0002 1.63185 10.0002 2.00004V2.66671H12.0002C12.3684 2.66671 12.6668 2.96519 12.6668 3.33337V7.46671L10.0002 5.33337V7.33337H9.3335C7.90536 7.33337 6.66683 8.52671 6.66683 10V12H8.00016V10C8.00016 9.30004 8.6335 8.66671 9.3335 8.66671H10.0002V10.6667L12.6668 8.53337V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V3.33337C3.3335 2.96519 3.63198 2.66671 4.00016 2.66671H6.00016V2.00004C6.00016 1.63185 6.29864 1.33337 6.66683 1.33337H9.3335Z" fill="currentColor"/>
    </svg>
  )
}
