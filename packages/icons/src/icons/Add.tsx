import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Add({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 7.3335V8.66683H12.6668V7.3335H3.3335Z" fill="currentColor"/>
      <path d="M8.6665 3.3335L7.33317 3.3335L7.33317 12.6668L8.6665 12.6668L8.6665 3.3335Z" fill="currentColor"/>
    </svg>
  )
}
