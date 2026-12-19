import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Cloudy2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 14.0002H4.6665C2.45736 14.0002 0.666504 12.2093 0.666504 10.0002C0.666504 8.25656 1.78214 6.7735 3.33853 6.22588C3.33497 6.15109 3.33317 6.07584 3.33317 6.00016C3.33317 3.42284 5.42251 1.3335 7.99984 1.3335C10.5772 1.3335 12.6665 3.42284 12.6665 6.00016C12.6665 6.07584 12.6647 6.15109 12.6612 6.22588C14.2175 6.7735 15.3332 8.25656 15.3332 10.0002C15.3332 12.2093 13.5423 14.0002 11.3332 14.0002Z" fill="currentColor"/>
    </svg>
  )
}
