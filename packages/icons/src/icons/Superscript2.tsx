import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Superscript2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 4.66667V13.3333H6V4.66667H2V3.33334H10V4.66667H7.33333ZM13.0338 4.38687C13.1361 4.28969 13.2 4.15231 13.2 4.00001C13.2 3.70545 12.9612 3.46667 12.6667 3.46667C12.3721 3.46667 12.1333 3.70545 12.1333 4.00001C12.1333 4.05083 12.1405 4.1 12.1537 4.14656L11.3843 4.36639C11.3511 4.24999 11.3333 4.12707 11.3333 4.00001C11.3333 3.26363 11.9303 2.66667 12.6667 2.66667C13.4031 2.66667 14 3.26363 14 4.00001C14 4.38183 13.8395 4.72616 13.5823 4.96923L12.4961 6.00001H14V6.66667H11.3333V6.00001L13.0338 4.38687Z" fill="currentColor"/>
    </svg>
  )
}
