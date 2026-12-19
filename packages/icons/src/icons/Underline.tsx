import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Underline({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 2V8C5.33317 9.47273 6.52708 10.6667 7.99984 10.6667C9.47257 10.6667 10.6665 9.47273 10.6665 8V2H11.9998V8C11.9998 10.2091 10.209 12 7.99984 12C5.7907 12 3.99984 10.2091 3.99984 8V2H5.33317ZM2.6665 13.3333H13.3332V14.6667H2.6665V13.3333Z" fill="currentColor"/>
    </svg>
  )
}
