import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TriangularFlagFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.77354 1.45407C3.34288 1.07515 2.6665 1.38095 2.6665 1.95459V14.6666H3.99984V12.0001H13.9929C14.6076 12.0001 14.8947 11.2389 14.4332 10.8329L3.77354 1.45407Z" fill="currentColor"/>
    </svg>
  )
}
