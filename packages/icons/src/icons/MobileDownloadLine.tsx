import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MobileDownloadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 2.66671V13.3334H11.3335V8.00004H12.6668V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V2.00004C3.3335 1.63185 3.63198 1.33337 4.00016 1.33337H8.66683V2.66671H4.66683ZM12.6668 4.00004H14.6668L12.0002 6.66671L9.3335 4.00004H11.3335V1.33337H12.6668V4.00004ZM8.66683 12C8.66683 12.3682 8.36836 12.6667 8.00016 12.6667C7.63196 12.6667 7.3335 12.3682 7.3335 12C7.3335 11.6318 7.63196 11.3334 8.00016 11.3334C8.36836 11.3334 8.66683 11.6318 8.66683 12Z" fill="currentColor"/>
    </svg>
  )
}
