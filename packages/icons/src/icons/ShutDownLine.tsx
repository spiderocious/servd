import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShutDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.17676 2.53803L4.94144 3.63043C3.566 4.59502 2.66683 6.19253 2.66683 8.00004C2.66683 10.9456 5.05464 13.3334 8.00016 13.3334C10.9457 13.3334 13.3335 10.9456 13.3335 8.00004C13.3335 6.19253 12.4343 4.59502 11.0589 3.63043L11.8236 2.53803C13.5429 3.74377 14.6668 5.74065 14.6668 8.00004C14.6668 11.6819 11.682 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8.00004C1.3335 5.74065 2.45746 3.74377 4.17676 2.53803ZM7.3335 8.00004V1.33337H8.66683V8.00004H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
