import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UnsplashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.66716 7.33333V10.6667H10.3338V7.33333H14.0005V14H2.00049V7.33333H5.66716ZM10.3338 2V5.33333H5.66716V2H10.3338Z" fill="currentColor"/>
    </svg>
  )
}
