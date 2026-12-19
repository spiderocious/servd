import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EthFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99977 0L3.08643 8.14673L7.99977 11.0495L12.9131 8.14673L7.99977 0ZM7.99977 16L3.08643 9.07813L7.99977 12L12.9131 9.07813L7.99977 16Z" fill="currentColor"/>
    </svg>
  )
}
