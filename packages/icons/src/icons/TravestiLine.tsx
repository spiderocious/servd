import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TravestiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.96767 5.69088C6.8089 5.04819 7.86003 4.66644 9.00043 4.66644C11.7618 4.66644 14.0004 6.90503 14.0004 9.66642C14.0004 12.4279 11.7618 14.6664 9.00043 14.6664C6.239 14.6664 4.00042 12.4279 4.00042 9.66642C4.00042 8.52609 4.38218 7.47489 5.02486 6.63369L3.10786 4.71669L1.45794 6.36661L0.515137 5.4238L4.75778 1.18115L5.70059 2.12397L4.05067 3.77388L5.96767 5.69088ZM9.00043 13.3331C11.0254 13.3331 12.6671 11.6915 12.6671 9.66642C12.6671 7.64143 11.0254 5.99977 9.00043 5.99977C6.97536 5.99977 5.33375 7.64143 5.33375 9.66642C5.33375 11.6915 6.97536 13.3331 9.00043 13.3331Z" fill="currentColor"/>
    </svg>
  )
}
