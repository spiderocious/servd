import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonal2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H7L4.97141 4.02859L7.13807 6.19526L6.19526 7.13807L4.02859 4.97141L2 7V2ZM14 14H9L11.0286 11.9714L8.86193 9.80473L9.80473 8.86193L11.9714 11.0286L14 9V14Z" fill="currentColor"/>
    </svg>
  )
}
