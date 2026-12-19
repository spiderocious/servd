import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PieChartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.36621V8.66662H14.6339C14.2994 12.0355 11.457 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6819 1.3335 7.99996C1.3335 4.54306 3.96462 1.70069 7.3335 1.36621ZM8.66683 1.36621C11.8164 1.67892 14.3212 4.18368 14.6339 7.33329H8.66683V1.36621Z" fill="currentColor"/>
    </svg>
  )
}
