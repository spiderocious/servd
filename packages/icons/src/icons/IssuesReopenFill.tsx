import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function IssuesReopenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C5.90388 14.6666 4.03399 13.6985 2.81266 12.1874L1.3335 13.6666V9.66658H5.3335L3.76188 11.2382C4.73742 12.513 6.27318 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992H14.6668ZM8.00016 6.66658C8.73656 6.66658 9.3335 7.26352 9.3335 7.99992C9.3335 8.73632 8.73656 9.33325 8.00016 9.33325C7.26376 9.33325 6.66683 8.73632 6.66683 7.99992C6.66683 7.26352 7.26376 6.66658 8.00016 6.66658ZM8.00016 1.33325C10.0964 1.33325 11.9664 2.30133 13.1876 3.81242L14.6668 2.33325V6.33325H10.6668L12.2384 4.76164C11.2629 3.48684 9.72716 2.66659 8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992H1.3335C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
