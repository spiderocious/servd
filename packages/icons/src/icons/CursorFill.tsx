import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CursorFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.2727 8.24028L11.3336 13.9025L9.45424 14.5866L7.3933 8.92435L4.61182 11.0282L5.60564 1.08887L12.7558 8.06401L9.2727 8.24028Z" fill="currentColor"/>
    </svg>
  )
}
