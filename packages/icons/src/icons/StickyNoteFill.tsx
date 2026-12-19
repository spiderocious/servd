import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StickyNoteFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 9.33333L9.92227 9.3378C9.6162 9.3734 9.3734 9.6162 9.3378 9.92227L9.33333 10V14H2.66551C2.29796 14 2 13.7034 2 13.3377V2.66227C2 2.29651 2.29663 2 2.66227 2H13.3377C13.7035 2 14 2.29833 14 2.66567V9.33333H10ZM14 10.6667L10.6667 13.998V10.6667H14Z" fill="currentColor"/>
    </svg>
  )
}
