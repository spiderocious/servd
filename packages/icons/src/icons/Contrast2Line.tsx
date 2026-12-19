import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Contrast2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C11.682 1.33105 14.6668 4.31583 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644ZM8.00016 13.3311C10.9457 13.3311 13.3335 10.9433 13.3335 7.99772C13.3335 5.05221 10.9457 2.66439 8.00016 2.66439C5.05464 2.66439 2.66683 5.05221 2.66683 7.99772C2.66683 10.9433 5.05464 13.3311 8.00016 13.3311ZM4.66706 10.2106C6.05346 10.1097 7.4115 9.52919 8.47156 8.46912C9.53163 7.40905 10.1121 6.05103 10.213 4.66463C10.4304 4.80931 10.6368 4.97753 10.8286 5.16929C12.3907 6.73139 12.3907 9.26405 10.8286 10.8261C9.2665 12.3883 6.73383 12.3883 5.17174 10.8261C4.97997 10.6344 4.81175 10.428 4.66706 10.2106Z" fill="currentColor"/>
    </svg>
  )
}
