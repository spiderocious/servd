import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HotspotLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.33329V2.66663H4.66683V13.3333H11.3335V7.33329H12.6668V14C12.6668 14.3682 12.3684 14.6666 12.0002 14.6666H4.00016C3.63198 14.6666 3.3335 14.3682 3.3335 14V1.99996C3.3335 1.63177 3.63198 1.33329 4.00016 1.33329H7.3335ZM8.66683 4.66663C9.40323 4.66663 10.0002 5.26358 10.0002 5.99996H8.66683V4.66663ZM8.66683 2.66663C10.5078 2.66663 12.0002 4.15901 12.0002 5.99996H10.6668C10.6668 4.89539 9.77143 3.99996 8.66683 3.99996V2.66663ZM8.66683 0.666626C11.6124 0.666626 14.0002 3.05444 14.0002 5.99996H12.6668C12.6668 3.79082 10.876 1.99996 8.66683 1.99996V0.666626Z" fill="currentColor"/>
    </svg>
  )
}
