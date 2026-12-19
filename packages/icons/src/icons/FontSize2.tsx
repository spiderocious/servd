import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontSize2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66683 3.99999V14H5.3335V3.99999H1.3335V2.66666H10.6668V3.99999H6.66683ZM12.0002 9.33332V14H10.6668V9.33332H8.66683V7.99999H14.0002V9.33332H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
