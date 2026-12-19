import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayLargeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 13.4638V2.53614C4 2.01252 4.57597 1.69329 5.02 1.97081L13.7621 7.43467C14.1799 7.69573 14.1799 8.3042 13.7621 8.56533L5.02 14.0291C4.57597 14.3067 4 13.9875 4 13.4638Z" fill="currentColor"/>
    </svg>
  )
}
