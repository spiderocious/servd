import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RestartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 4.31814 4.31826 1.33337 8.00016 1.33337C11.682 1.33337 14.6668 4.31814 14.6668 8.00004C14.6668 11.6819 11.682 14.6667 8.00016 14.6667ZM11.2136 11.3841C12.1087 10.5338 12.6668 9.33211 12.6668 8.00004C12.6668 5.42271 10.5775 3.33337 8.00016 3.33337C5.42284 3.33337 3.3335 5.42271 3.3335 8.00004C3.3335 10.5774 5.42284 12.6667 8.00016 12.6667C8.70743 12.6667 9.3779 12.5094 9.97856 12.2278L9.3287 11.0581C8.9217 11.2352 8.47236 11.3334 8.00016 11.3334C6.15922 11.3334 4.66683 9.84097 4.66683 8.00004C4.66683 6.15909 6.15922 4.66671 8.00016 4.66671C9.8411 4.66671 11.3335 6.15909 11.3335 8.00004H9.3335L11.2136 11.3841Z" fill="currentColor"/>
    </svg>
  )
}
