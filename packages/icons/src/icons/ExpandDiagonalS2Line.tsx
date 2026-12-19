import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalS2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 5.60964V8.00016H3.3335V3.3335H8.00016V4.66683H5.60964L11.3335 10.3907V8.00016H12.6668V12.6668H8.00016V11.3335H10.3907L4.66683 5.60964Z" fill="currentColor"/>
    </svg>
  )
}
