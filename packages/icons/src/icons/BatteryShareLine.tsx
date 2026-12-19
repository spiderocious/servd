import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BatteryShareLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 1.33337C9.7017 1.33337 10.0002 1.63185 10.0002 2.00004V2.66671H12.0002C12.3684 2.66671 12.6668 2.96519 12.6668 3.33337V4.66671H11.3335V4.00004H8.66683V2.66671H7.3335V4.00004H4.66683V13.3334H11.3335V11.3334H12.6668V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V3.33337C3.3335 2.96519 3.63198 2.66671 4.00016 2.66671H6.00016V2.00004C6.00016 1.63185 6.29864 1.33337 6.66683 1.33337H9.3335ZM10.0002 5.33337L13.3335 8.00004L10.0002 10.6667V8.66671H9.3335C8.63056 8.66671 8.00016 9.30004 8.00016 10V12H6.66683V10C6.66683 8.52731 7.86076 7.33337 9.3335 7.33337H10.0002V5.33337Z" fill="currentColor"/>
    </svg>
  )
}
