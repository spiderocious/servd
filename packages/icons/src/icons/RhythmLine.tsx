import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RhythmLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 6H2.66683V14H1.3335V6ZM5.3335 2H6.66683V14H5.3335V2ZM9.3335 8H10.6668V14H9.3335V8ZM13.3335 4H14.6668V14H13.3335V4Z" fill="currentColor"/>
    </svg>
  )
}
