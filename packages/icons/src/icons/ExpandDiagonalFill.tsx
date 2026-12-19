import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2H9L11.0286 4.02859L8.86193 6.19526L9.80473 7.13807L11.9714 4.97141L14 7V2ZM2 14H7L4.97141 11.9714L7.13807 9.80473L6.19526 8.86193L4.02859 11.0286L2 9V14Z" fill="currentColor"/>
    </svg>
  )
}
