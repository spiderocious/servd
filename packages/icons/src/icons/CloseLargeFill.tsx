import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloseLargeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.0571 7.99992L1.86182 2.80462L2.80462 1.86182L7.9999 7.05705L13.1952 1.86182L14.138 2.80462L8.9427 7.99992L14.138 13.1951L13.1952 14.138L7.9999 8.94272L2.80462 14.138L1.86182 13.1951L7.0571 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
