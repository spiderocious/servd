import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.72408 7.99988L3.52881 11.1951L4.47162 12.1379L8.60968 7.99988L4.47162 3.86182L3.52881 4.80462L6.72408 7.99988ZM11.3335 3.99989V11.9999H10.0002V3.99989H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
