import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftUpLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1857 12.2425L12.243 13.1853L4.61947 5.56181V9.28564H3.28613V3.28564H9.28615V4.61898H5.56225L13.1857 12.2425Z" fill="currentColor"/>
    </svg>
  )
}
