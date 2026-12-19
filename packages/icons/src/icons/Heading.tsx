import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Heading({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 7.33332V2.66666H12.6668V14H11.3335V8.66666H4.66683V14H3.3335V2.66666H4.66683V7.33332H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
