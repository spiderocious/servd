import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FoggyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.05604 8.67143C0.804857 8.05256 0.666504 7.37583 0.666504 6.66683C0.666504 3.72131 3.05432 1.3335 5.99984 1.3335C8.2631 1.3335 10.1971 2.74327 10.9716 4.73259C11.1966 4.68943 11.4289 4.66683 11.6665 4.66683C13.6916 4.66683 15.3332 6.30845 15.3332 8.3335C15.3332 8.44743 15.328 8.5601 15.3178 8.67143H13.9756C13.9916 8.5611 13.9998 8.44823 13.9998 8.3335C13.9998 7.04483 12.9552 6.00016 11.6665 6.00016C11.0135 6.00016 10.4232 6.26838 9.9997 6.70063C9.99977 6.68936 9.99984 6.6781 9.99984 6.66683C9.99984 4.45769 8.20897 2.66683 5.99984 2.66683C3.7907 2.66683 1.99984 4.45769 1.99984 6.66683C1.99984 7.3973 2.19564 8.08203 2.53761 8.67143H1.05604ZM2.6665 12.6668H13.9998V14.0002H2.6665V12.6668ZM1.33317 10.0002H15.3332V11.3335H1.33317V10.0002Z" fill="currentColor"/>
    </svg>
  )
}
