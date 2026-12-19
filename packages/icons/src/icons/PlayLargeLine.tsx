import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayLargeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 12.261V3.73897L12.1509 8L5.33333 12.261ZM4 2.53614V13.4638C4 13.9875 4.57597 14.3067 5.02 14.0291L13.7621 8.56533C14.1799 8.3042 14.1799 7.69573 13.7621 7.43467L5.02 1.97081C4.57597 1.69329 4 2.01252 4 2.53614Z" fill="currentColor"/>
    </svg>
  )
}
