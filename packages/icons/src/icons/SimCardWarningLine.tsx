import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SimCardWarningLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1378 4.47139C13.2628 4.59639 13.3332 4.76598 13.3332 4.94275V14C13.3332 14.3682 13.0347 14.6667 12.6665 14.6667H3.33317C2.96498 14.6667 2.6665 14.3682 2.6665 14V2.00004C2.6665 1.63185 2.96498 1.33337 3.33317 1.33337H9.99984L13.1378 4.47139ZM3.99984 13.3334H11.9998V5.21944L9.4471 2.66671H3.99984V13.3334ZM8.6665 11.3334H7.33317V10H8.6665V11.3334ZM8.6665 8.66671H7.33317V4.66671H8.6665V8.66671Z" fill="currentColor"/>
    </svg>
  )
}
