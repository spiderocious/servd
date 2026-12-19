import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalS2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 3.3335V8.3335L5.36209 6.3049L9.69543 10.6382L7.66683 12.6668H12.6668V7.66683L10.6382 9.69543L6.3049 5.36209L8.3335 3.3335H3.3335Z" fill="currentColor"/>
    </svg>
  )
}
