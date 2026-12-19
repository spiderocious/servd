import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GovernmentFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33317 12.6667V5.33333H0.666504V4H2.6665V2.66667C2.6665 2.29848 2.96498 2 3.33317 2H12.6665C13.0347 2 13.3332 2.29848 13.3332 2.66667V4H15.3332V5.33333H14.6665V12.6667H15.3332V14H0.666504V12.6667H1.33317ZM8.6665 12.6667V8H7.33317V12.6667H8.6665ZM5.33317 12.6667V8H3.99984V12.6667H5.33317ZM11.9998 12.6667V8H10.6665V12.6667H11.9998ZM3.99984 3.33333V4H11.9998V3.33333H3.99984Z" fill="currentColor"/>
    </svg>
  )
}
