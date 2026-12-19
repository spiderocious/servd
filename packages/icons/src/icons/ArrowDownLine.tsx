import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66657 10.7809L12.2426 7.2049L13.1854 8.1477L7.99991 13.3332L2.81445 8.1477L3.75727 7.2049L7.33324 10.7809V2.6665H8.66657V10.7809Z" fill="currentColor"/>
    </svg>
  )
}
