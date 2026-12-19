import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GameLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33337C10.0812 1.33337 11.9394 2.28685 13.162 3.78076L8.94296 8.00004L13.162 12.2193C11.9394 13.7132 10.0812 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 4.31814 4.31826 1.33337 8.00016 1.33337ZM8.00016 2.66671C5.05464 2.66671 2.66683 5.05452 2.66683 8.00004C2.66683 10.9456 5.05464 13.3334 8.00016 13.3334C9.14896 13.3334 10.2367 12.9688 11.1318 12.3183L11.2702 12.2134L7.05743 8.00004L11.2702 3.78604L11.1318 3.68178C10.2894 3.06958 9.2763 2.71059 8.20223 2.67047L8.00016 2.66671ZM8.00016 3.33337C8.55243 3.33337 9.00016 3.78109 9.00016 4.33337C9.00016 4.88566 8.55243 5.33337 8.00016 5.33337C7.4479 5.33337 7.00016 4.88566 7.00016 4.33337C7.00016 3.78109 7.4479 3.33337 8.00016 3.33337Z" fill="currentColor"/>
    </svg>
  )
}
