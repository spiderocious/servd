import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CheckLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66647 10.1138L12.7947 3.9856L13.7375 4.9284L6.66647 11.9994L2.42383 7.75685L3.36664 6.81405L6.66647 10.1138Z" fill="currentColor"/>
    </svg>
  )
}
