import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function XingLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.6295 2.33325L9.2066 9.99332L11.9049 14.6666H10.3649L7.66807 9.99418L7.66687 9.99352L12.0895 2.33325H13.6295ZM5.54022 4.66659L7.15493 7.46405L7.15367 7.46479L5.11289 10.9999H3.57422L5.61477 7.46332L4.00089 4.66659H5.54022Z" fill="currentColor"/>
    </svg>
  )
}
