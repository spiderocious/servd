import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHorizontalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.333496 7.99984L3.63333 4.70003L3.63267 7.33317H6.66683V8.66651H3.63234L3.63168 11.298L0.333496 7.99984ZM9.3335 8.66651H12.3669L12.3668 11.2994L15.6668 7.99957L12.367 4.69971L12.367 7.33317H9.3335V8.66651Z" fill="currentColor"/>
    </svg>
  )
}
