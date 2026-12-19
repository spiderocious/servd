import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Overline({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.1638 12H5.83588L4.76922 14.6667H3.33317L7.33317 4.66667H8.6665L12.6665 14.6667H11.2304L10.1638 12ZM9.63044 10.6667L7.99984 6.59011L6.36922 10.6667H9.63044ZM2.6665 2H13.3332V3.33333H2.6665V2Z" fill="currentColor"/>
    </svg>
  )
}
