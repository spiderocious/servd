import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66657 5.21879V13.3332H7.33324V5.21879L3.75727 8.79477L2.81445 7.85197L7.99991 2.6665L13.1854 7.85197L12.2426 8.79477L8.66657 5.21879Z" fill="currentColor"/>
    </svg>
  )
}
