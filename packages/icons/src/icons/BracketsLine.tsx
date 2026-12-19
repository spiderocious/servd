import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BracketsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 2V3.33333H3.99984V12.6667H5.99984V14H2.6665V2H5.99984ZM9.99984 2H13.3332V14H9.99984V12.6667H11.9998V3.33333H9.99984V2Z" fill="currentColor"/>
    </svg>
  )
}
