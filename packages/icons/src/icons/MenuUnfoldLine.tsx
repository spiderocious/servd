import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfoldLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 11.9997V13.3331H2V11.9997H14ZM11.6025 2.60229L14.6667 5.66642L11.6025 8.73055L10.6597 7.78775L12.7811 5.66642L10.6597 3.5451L11.6025 2.60229ZM8 7.33308V8.66641H2V7.33308H8ZM8 2.66642V3.99975H2V2.66642H8Z" fill="currentColor"/>
    </svg>
  )
}
