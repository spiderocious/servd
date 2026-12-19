import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseDiagonalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66672H8.66667V7.3334H13.3333V6.00005H10.9428L13.8047 3.13812L12.8619 2.19531L10 5.05724V2.66672ZM2.66672 10H5.05724L2.19531 12.8619L3.13812 13.8047L6.00005 10.9428V13.3333H7.3334V8.66667H2.66672V10Z" fill="currentColor"/>
    </svg>
  )
}
