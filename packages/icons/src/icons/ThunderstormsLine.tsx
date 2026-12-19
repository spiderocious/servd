import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ThunderstormsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 12.0002V10.6668H11.6665C12.9552 10.6668 13.9998 9.62216 13.9998 8.3335C13.9998 7.04483 12.9552 6.00016 11.6665 6.00016C11.0135 6.00016 10.4232 6.26838 9.9997 6.70063C9.99977 6.68936 9.99984 6.6781 9.99984 6.66683C9.99984 4.45769 8.20897 2.66683 5.99984 2.66683C3.7907 2.66683 1.99984 4.45769 1.99984 6.66683C1.99984 8.40843 3.11292 9.8901 4.6665 10.4392V11.8322C2.3662 11.2401 0.666504 9.15196 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C8.2631 1.3335 10.1971 2.74327 10.9716 4.73259C11.1966 4.68943 11.4289 4.66683 11.6665 4.66683C13.6916 4.66683 15.3332 6.30845 15.3332 8.3335C15.3332 10.3586 13.6916 12.0002 11.6665 12.0002H11.3332ZM8.6665 10.67H10.6665L7.33317 15.0034V12.0034H5.33317L8.6665 7.66683V10.67Z" fill="currentColor"/>
    </svg>
  )
}
