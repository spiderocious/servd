import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Italic({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99984 13.3333H4.6665V12H6.61758L8.02817 3.99999H5.99984V2.66666H11.3332V3.99999H9.3821L7.9715 12H9.99984V13.3333Z" fill="currentColor"/>
    </svg>
  )
}
