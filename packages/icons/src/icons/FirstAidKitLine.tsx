import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FirstAidKitLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 0.666626C11.035 0.666626 11.3335 0.965106 11.3335 1.33329V3.33329H14.0002C14.3684 3.33329 14.6668 3.63177 14.6668 3.99996V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V3.99996C1.3335 3.63177 1.63198 3.33329 2.00016 3.33329H4.66683V1.33329C4.66683 0.965106 4.96531 0.666626 5.3335 0.666626H10.6668ZM13.3335 4.66663H2.66683V12.6666H13.3335V4.66663ZM8.66683 5.99996V7.99996H10.6668V9.33329H8.66616L8.66683 11.3333H7.3335L7.33283 9.33329H5.3335V7.99996H7.3335V5.99996H8.66683ZM10.0002 1.99996H6.00016V3.33329H10.0002V1.99996Z" fill="currentColor"/>
    </svg>
  )
}
