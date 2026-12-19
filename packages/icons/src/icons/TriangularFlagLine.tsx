import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TriangularFlagLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.99984 3.42912V10.6667H12.2259L3.99984 3.42912ZM2.6665 1.95459C2.6665 1.38095 3.34288 1.07515 3.77354 1.45407L14.4332 10.8329C14.8947 11.2389 14.6076 12.0001 13.9929 12.0001H3.99984V14.6666H2.6665V1.95459Z" fill="currentColor"/>
    </svg>
  )
}
