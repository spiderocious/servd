import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontSansSerif({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6665 2.66666H12.6665V3.99999H6.6665V7.99999H11.9998V9.33332H6.6665V14H4.6665V2.66666Z" fill="currentColor"/>
    </svg>
  )
}
