import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RouterFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3334 9.33337V7.33337H8.66673V9.33337H12.0001C12.3683 9.33337 12.6667 9.63184 12.6667 10V14C12.6667 14.3682 12.3683 14.6667 12.0001 14.6667H4.0001C3.63191 14.6667 3.33343 14.3682 3.33343 14V10C3.33343 9.63184 3.63191 9.33337 4.0001 9.33337H7.3334ZM1.67383 5.89128C2.55621 3.24287 5.05517 1.33337 8.00007 1.33337C10.9451 1.33337 13.444 3.24287 14.3264 5.89128L13.0611 6.31303C12.3552 4.1943 10.3561 2.66671 8.00007 2.66671C5.64415 2.66671 3.64499 4.1943 2.93908 6.31303L1.67383 5.89128ZM4.20433 6.73477C4.73377 5.14573 6.23314 4.00004 8.00007 4.00004C9.76707 4.00004 11.2664 5.14573 11.7959 6.73477L10.5306 7.15651C10.1777 6.09717 9.17807 5.33337 8.00007 5.33337C6.82213 5.33337 5.82255 6.09717 5.46959 7.15651L4.20433 6.73477Z" fill="currentColor"/>
    </svg>
  )
}
