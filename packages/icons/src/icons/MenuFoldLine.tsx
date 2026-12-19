import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFoldLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 11.9997V13.3331H2.00016V11.9997H14.0002ZM4.39762 2.60229L5.34044 3.5451L3.21912 5.66642L5.34044 7.78775L4.39762 8.73055L1.3335 5.66642L4.39762 2.60229ZM14.0002 7.33308V8.66641H8.00016V7.33308H14.0002ZM14.0002 2.66642V3.99975H8.00016V2.66642H14.0002Z" fill="currentColor"/>
    </svg>
  )
}
