import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NewspaperLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 13.3333V2.66665H2.66683V12.6666C2.66683 13.0348 2.96531 13.3333 3.3335 13.3333H10.6668ZM12.6668 14.6666H3.3335C2.22893 14.6666 1.3335 13.7712 1.3335 12.6666V1.99998C1.3335 1.63179 1.63198 1.33331 2.00016 1.33331H11.3335C11.7017 1.33331 12.0002 1.63179 12.0002 1.99998V6.66665H14.6668V12.6666C14.6668 13.7712 13.7714 14.6666 12.6668 14.6666ZM12.0002 7.99998V12.6666C12.0002 13.0348 12.2986 13.3333 12.6668 13.3333C13.035 13.3333 13.3335 13.0348 13.3335 12.6666V7.99998H12.0002ZM4.00016 3.99998H8.00016V7.99998H4.00016V3.99998ZM5.3335 5.33331V6.66665H6.66683V5.33331H5.3335ZM4.00016 8.66665H9.3335V9.99998H4.00016V8.66665ZM4.00016 10.6666H9.3335V12H4.00016V10.6666Z" fill="currentColor"/>
    </svg>
  )
}
