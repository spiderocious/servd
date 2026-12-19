import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartPulseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0002 2C13.0252 2 14.6668 3.66667 14.6668 6C14.6668 10.6667 9.66683 13.3333 8.00016 14.3333C6.68176 13.5423 3.27766 11.7084 1.9125 8.66667H5.04429L5.66683 7.62913L7.66683 10.9625L9.0443 8.66667H11.3335V7.33333H8.28936L7.66683 8.37087L5.66683 5.03757L4.28937 7.33333L1.47366 7.33327C1.38295 6.9084 1.3335 6.4641 1.3335 6C1.3335 3.66667 3.00016 2 5.00016 2C6.24014 2 7.3335 2.66667 8.00016 3.33333C8.66683 2.66667 9.76016 2 11.0002 2Z" fill="currentColor"/>
    </svg>
  )
}
