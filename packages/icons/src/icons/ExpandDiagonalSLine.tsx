import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.3907 4.66683H8.00016V3.3335H12.6668V8.00016H11.3335V5.60964L5.60964 11.3335H8.00016V12.6668H3.3335V8.00016H4.66683V10.3907L10.3907 4.66683Z" fill="currentColor"/>
    </svg>
  )
}
