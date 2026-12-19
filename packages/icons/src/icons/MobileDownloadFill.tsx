import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MobileDownloadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 4.00004C8.00016 2.97557 8.3853 2.04105 9.0187 1.33337H4.00016C3.63198 1.33337 3.3335 1.63185 3.3335 2.00004V14C3.3335 14.3682 3.63198 14.6667 4.00016 14.6667H12.0002C12.3684 14.6667 12.6668 14.3682 12.6668 14V7.94471C12.45 7.98111 12.2273 8.00004 12.0002 8.00004C9.79103 8.00004 8.00016 6.20918 8.00016 4.00004ZM8.00016 11.3334C8.36836 11.3334 8.66683 11.6318 8.66683 12C8.66683 12.3682 8.36836 12.6667 8.00016 12.6667C7.63196 12.6667 7.3335 12.3682 7.3335 12C7.3335 11.6318 7.63196 11.3334 8.00016 11.3334ZM14.6668 4.00004H12.6668V1.33337H11.3335V4.00004H9.3335L12.0002 6.66671L14.6668 4.00004Z" fill="currentColor"/>
    </svg>
  )
}
