import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GameFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33337C10.0812 1.33337 11.9394 2.28685 13.162 3.78076L8.94296 8.00004L13.162 12.2193C11.9394 13.7132 10.0812 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 4.31814 4.31826 1.33337 8.00016 1.33337ZM8.00016 3.33337C7.4479 3.33337 7.00016 3.78109 7.00016 4.33337C7.00016 4.88566 7.4479 5.33337 8.00016 5.33337C8.55243 5.33337 9.00016 4.88566 9.00016 4.33337C9.00016 3.78109 8.55243 3.33337 8.00016 3.33337Z" fill="currentColor"/>
    </svg>
  )
}
