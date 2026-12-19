import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ProhibitedLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.7297 3.78665L12.2134 11.2704C12.9159 10.367 13.3335 9.23265 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C6.76743 2.66659 5.63309 3.08421 4.7297 3.78665ZM11.2706 12.2132L3.78689 4.72945C3.08446 5.63284 2.66683 6.76718 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C9.2329 13.3333 10.3672 12.9157 11.2706 12.2132ZM3.28612 3.28587C4.49182 2.08017 6.1594 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 9.84065 13.9199 11.5083 12.7142 12.714C11.5085 13.9197 9.8409 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 6.15915 2.08042 4.49157 3.28612 3.28587Z" fill="currentColor"/>
    </svg>
  )
}
