import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseHorizontalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.99984 7.99984L12.2996 4.70003L12.299 7.33317H15.3332V8.66651H12.2987L12.298 11.298L8.99984 7.99984ZM0.666504 8.66651H3.69992L3.69987 11.2994L6.99984 7.99957L3.7 4.69971L3.69995 7.33317H0.666504V8.66651Z" fill="currentColor"/>
    </svg>
  )
}
