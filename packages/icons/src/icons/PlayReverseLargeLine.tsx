import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayReverseLargeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6665 12.261V3.73897L3.84884 8L10.6665 12.261ZM11.9998 2.53614V13.4638C11.9998 13.9875 11.4238 14.3067 10.9798 14.0291L2.23765 8.56533C1.81987 8.3042 1.81987 7.69573 2.23765 7.43467L10.9798 1.97081C11.4239 1.69329 11.9998 2.01252 11.9998 2.53614Z" fill="currentColor"/>
    </svg>
  )
}
