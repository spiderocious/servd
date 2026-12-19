import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TempHotFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 6.8363V3.33317C5.3335 1.86041 6.5274 0.666504 8.00016 0.666504C9.4729 0.666504 10.6668 1.86041 10.6668 3.33317V6.8363C11.8758 7.67957 12.6668 9.0807 12.6668 10.6665C12.6668 13.2438 10.5775 15.3332 8.00016 15.3332C5.42284 15.3332 3.3335 13.2438 3.3335 10.6665C3.3335 9.0807 4.12451 7.67957 5.3335 6.8363ZM7.3335 8.08384C6.18334 8.3799 5.3335 9.42397 5.3335 10.6665C5.3335 12.1392 6.5274 13.3332 8.00016 13.3332C9.4729 13.3332 10.6668 12.1392 10.6668 10.6665C10.6668 9.42397 9.81696 8.3799 8.66683 8.08384V3.33317H7.3335V8.08384Z" fill="currentColor"/>
    </svg>
  )
}
