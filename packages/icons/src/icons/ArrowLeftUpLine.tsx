import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.27614 5.33333L12.0139 11.0711L11.0711 12.0139L5.33333 6.27614V11.3333H4V4H11.3333V5.33333H6.27614Z" fill="currentColor"/>
    </svg>
  )
}
