import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function H1({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 13.3333H7.3335V8.66666H2.66683V13.3333H1.3335V2.66666H2.66683V7.33332H7.3335V2.66666H8.66683V13.3333ZM14.0005 5.33332V13.3333H12.6672L12.6668 6.80266L11.3335 7.15999V5.77999L13.0005 5.33332H14.0005Z" fill="currentColor"/>
    </svg>
  )
}
