import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UnsplashLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66717 6.66667V9.33333H9.3333L9.33397 6.66667H14.0006L14 9.33333L14.0005 14H2.00049V6.66667H6.66717ZM5.33382 8H3.33382V12.6667H12.6672V10.6667L12.667 8H10.667L10.6663 10.6667H5.33382V8ZM10.6672 2V6H5.33382V2H10.6672ZM9.33384 3.33333H6.66717V4.66667H9.33384V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
