import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayReverseLargeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.9998 13.4638V2.53614C11.9998 2.01252 11.4239 1.69329 10.9798 1.97081L2.23765 7.43467C1.81987 7.69573 1.81987 8.3042 2.23765 8.56533L10.9798 14.0291C11.4238 14.3067 11.9998 13.9875 11.9998 13.4638Z" fill="currentColor"/>
    </svg>
  )
}
