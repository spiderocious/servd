import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StopLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 4.66659V11.3333H11.3335V4.66659H4.66683ZM4.00016 3.33325H12.0002C12.3684 3.33325 12.6668 3.63173 12.6668 3.99992V11.9999C12.6668 12.3681 12.3684 12.6666 12.0002 12.6666H4.00016C3.63198 12.6666 3.3335 12.3681 3.3335 11.9999V3.99992C3.3335 3.63173 3.63198 3.33325 4.00016 3.33325Z" fill="currentColor"/>
    </svg>
  )
}
