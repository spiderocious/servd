import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHorizontalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.333496 7.99984L3.63333 4.70003L4.57614 5.64285L2.88578 7.33317H6.66683V8.66651H2.88578L4.57448 10.3552L3.63168 11.298L0.333496 7.99984ZM9.3335 8.66651H13.114L11.424 10.3565L12.3668 11.2994L15.6668 7.99957L12.367 4.69971L11.4242 5.64252L13.1149 7.33317H9.3335V8.66651Z" fill="currentColor"/>
    </svg>
  )
}
