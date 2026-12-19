import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Menu4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 12.0001V13.3334H3.33333V12.0001H10.6667ZM14 7.33342V8.66675H2V7.33342H14ZM12.6667 2.66675V4.00008H5.33333V2.66675H12.6667Z" fill="currentColor"/>
    </svg>
  )
}
