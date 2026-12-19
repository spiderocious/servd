import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnticlockwiseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99984 6.66667H5.99984L3.33317 10L0.666504 6.66667H2.6665V5.33333C2.6665 3.49239 4.15889 2 5.99984 2H8.6665V3.33333H5.99984C4.89527 3.33333 3.99984 4.22877 3.99984 5.33333V6.66667ZM7.33317 6H13.9998C14.368 6 14.6665 6.29848 14.6665 6.66667V13.3333C14.6665 13.7015 14.368 14 13.9998 14H7.33317C6.96497 14 6.6665 13.7015 6.6665 13.3333V6.66667C6.6665 6.29848 6.96497 6 7.33317 6Z" fill="currentColor"/>
    </svg>
  )
}
