import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerLeftUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66687 12.6668L12.6668 12.6669V11.3336L8.0002 11.3335L8.00013 4.5523L10.6333 7.18543L11.5761 6.24264L7.33347 2L3.09082 6.24264L4.03363 7.18543L6.6668 4.55227L6.66687 12.6668Z" fill="currentColor"/>
    </svg>
  )
}
