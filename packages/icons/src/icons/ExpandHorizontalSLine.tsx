import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandHorizontalSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.96634 4.70003L1.6665 7.99984L4.96468 11.298L5.90749 10.3552L4.21879 8.66651H11.7804L10.0904 10.3565L11.0332 11.2994L14.3332 7.99957L11.0334 4.69971L10.0905 5.64252L11.7812 7.33317H4.21879L5.90914 5.64285L4.96634 4.70003Z" fill="currentColor"/>
    </svg>
  )
}
