import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DropFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.75736 4.42184L8 0.179199L12.2427 4.42184C14.5858 6.76499 14.5858 10.564 12.2427 12.9071C9.89947 15.2503 6.10051 15.2503 3.75736 12.9071C1.41421 10.564 1.41421 6.76499 3.75736 4.42184Z" fill="currentColor"/>
    </svg>
  )
}
