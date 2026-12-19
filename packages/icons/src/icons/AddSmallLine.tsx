import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AddSmallLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 7.33325V3.33325H8.66683V7.33325H12.6668V8.66659H8.66683V12.6666H7.3335V8.66659H3.3335V7.33325H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
