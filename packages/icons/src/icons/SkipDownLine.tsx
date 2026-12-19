import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99989 6.72407L4.80463 3.52881L3.86182 4.47162L7.99989 8.60967L12.138 4.47162L11.1952 3.52881L7.99989 6.72407ZM11.9999 11.3335H3.99989V10.0002H11.9999V11.3335Z" fill="currentColor"/>
    </svg>
  )
}
