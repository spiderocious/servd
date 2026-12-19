import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseDiagonal2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00005 2.66672H7.3334V7.3334H2.66672V6.00005H5.05724L2.19531 3.13812L3.13812 2.19531L6.00005 5.05724V2.66672ZM13.3333 10H10.9428L13.8047 12.8619L12.8619 13.8047L10 10.9428V13.3333H8.66667V8.66667H13.3333V10Z" fill="currentColor"/>
    </svg>
  )
}
