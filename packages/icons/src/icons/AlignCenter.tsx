import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignCenter({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2.66666H14V3.99999H2V2.66666ZM3.33333 12.6667H12.6667V14H3.33333V12.6667ZM2 9.33332H14V10.6667H2V9.33332ZM3.33333 5.99999H12.6667V7.33332H3.33333V5.99999Z" fill="currentColor"/>
    </svg>
  )
}
