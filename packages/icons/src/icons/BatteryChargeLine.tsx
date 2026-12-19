import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BatteryChargeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 12.6667H2.00016C1.63198 12.6667 1.3335 12.3682 1.3335 12V4.00004C1.3335 3.63185 1.63198 3.33337 2.00016 3.33337H6.41683L5.63905 4.66671H2.66683V11.3334H5.3335V12.6667ZM8.25016 12.6667L9.02796 11.3334H12.0002V4.66671H9.3335V3.33337H12.6668C13.035 3.33337 13.3335 3.63185 13.3335 4.00004V12C13.3335 12.3682 13.035 12.6667 12.6668 12.6667H8.25016ZM14.0002 6.00004H15.3335V10H14.0002V6.00004ZM8.00016 7.33337H10.0002L6.66683 12.6667V8.66671H4.66683L8.00016 3.33337V7.33337Z" fill="currentColor"/>
    </svg>
  )
}
