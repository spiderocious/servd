import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HotspotFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 1.33329V7.33329H11.9998V14C11.9998 14.3682 11.7014 14.6666 11.3332 14.6666H3.33317C2.96498 14.6666 2.6665 14.3682 2.6665 14V1.99996C2.6665 1.63177 2.96498 1.33329 3.33317 1.33329H7.33317ZM8.6665 4.66663C9.4029 4.66663 9.99984 5.26358 9.99984 5.99996H8.6665V4.66663ZM8.6665 2.66663C10.5074 2.66663 11.9998 4.15901 11.9998 5.99996H10.6665C10.6665 4.89539 9.7711 3.99996 8.6665 3.99996V2.66663ZM8.6665 0.666626C11.612 0.666626 13.9998 3.05444 13.9998 5.99996H12.6665C12.6665 3.79082 10.8756 1.99996 8.6665 1.99996V0.666626Z" fill="currentColor"/>
    </svg>
  )
}
