import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseHorizontalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.99984 7.99984L12.2996 4.70003L13.2425 5.64285L11.5521 7.33317H15.3332V8.66651H11.5521L13.2408 10.3552L12.298 11.298L8.99984 7.99984ZM0.666504 8.66651H4.44706L2.75706 10.3565L3.69987 11.2994L6.99984 7.99957L3.7 4.69971L2.7572 5.64252L4.44788 7.33317H0.666504V8.66651Z" fill="currentColor"/>
    </svg>
  )
}
