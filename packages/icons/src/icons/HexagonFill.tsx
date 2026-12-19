import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HexagonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6665 1.66675L15.3332 8.00008L11.6665 14.3334H4.33317L0.666504 8.00008L4.33317 1.66675H11.6665Z" fill="currentColor"/>
    </svg>
  )
}
