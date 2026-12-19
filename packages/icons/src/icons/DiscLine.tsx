import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DiscLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0002 3.0543V7.99996C10.0002 9.10456 9.10476 9.99996 8.00016 9.99996C6.89556 9.99996 6.00016 9.10456 6.00016 7.99996C6.00016 6.89536 6.89556 5.99996 8.00016 5.99996C8.2339 5.99996 8.4583 6.04006 8.66683 6.11376V1.36621C12.0357 1.70069 14.6668 4.54306 14.6668 7.99996C14.6668 11.6819 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6819 1.3335 7.99996C1.3335 4.54306 3.96462 1.70069 7.3335 1.36621V2.70789C4.70262 3.03595 2.66683 5.28021 2.66683 7.99996C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99996C13.3335 5.7617 11.9547 3.84548 10.0002 3.0543Z" fill="currentColor"/>
    </svg>
  )
}
