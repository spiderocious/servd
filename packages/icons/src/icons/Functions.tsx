import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Functions({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 12L8.45323 7.99999L3.3335 3.99999V2.66666H12.6668V3.99999H5.50915L10.6668 7.99999L5.50915 12H12.6668V13.3333H3.3335V12Z" fill="currentColor"/>
    </svg>
  )
}
