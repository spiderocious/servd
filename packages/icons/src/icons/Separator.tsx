import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Separator({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 7.33333H2.66683V8.66666H1.3335V7.33333ZM4.00016 7.33333H12.0002V8.66666H4.00016V7.33333ZM13.3335 7.33333H14.6668V8.66666H13.3335V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
