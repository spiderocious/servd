import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MicrosoftLoopFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.00004C14.6668 11.6819 11.682 14.6667 8.00016 14.6667H4.44331C5.78988 13.6986 6.66683 12.1184 6.66683 10.3334H8.00016C9.28883 10.3334 10.3335 9.28871 10.3335 8.00004C10.3335 6.71137 9.28883 5.66671 8.00016 5.66671C6.7115 5.66671 5.66683 6.71137 5.66683 8.00004V10.3334C5.66683 12.7266 3.72673 14.6667 1.3335 14.6667V8.00004C1.3335 4.31814 4.31826 1.33337 8.00016 1.33337C11.682 1.33337 14.6668 4.31814 14.6668 8.00004Z" fill="currentColor"/>
    </svg>
  )
}
