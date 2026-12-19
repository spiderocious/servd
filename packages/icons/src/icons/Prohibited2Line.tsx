import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Prohibited2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.2706 3.78665L3.78689 11.2704C3.08446 10.367 2.66683 9.23265 2.66683 7.99992C2.66683 5.0544 5.05464 2.66659 8.00016 2.66659C9.2329 2.66659 10.3672 3.08421 11.2706 3.78665ZM4.7297 12.2132L12.2134 4.72945C12.9159 5.63284 13.3335 6.76718 13.3335 7.99992C13.3335 10.9455 10.9457 13.3333 8.00016 13.3333C6.76743 13.3333 5.63309 12.9157 4.7297 12.2132ZM8.00016 1.33325C4.31826 1.33325 1.3335 4.31802 1.3335 7.99992C1.3335 11.6815 4.31864 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31839 11.6817 1.33325 8.00016 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
