import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QrCodeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 11.3333V10.6667H8.66667V8.66667H10.6667V10H12V11.3333H11.3333V12.6667H10V14H8.66667V12H10V11.3333H10.6667ZM14 14H11.3333V12.6667H12.6667V11.3333H14V14ZM2 2H7.33333V7.33333H2V2ZM8.66667 2H14V7.33333H8.66667V2ZM2 8.66667H7.33333V14H2V8.66667ZM12 8.66667H14V10H12V8.66667ZM4 4V5.33333H5.33333V4H4ZM4 10.6667V12H5.33333V10.6667H4ZM10.6667 4V5.33333H12V4H10.6667Z" fill="currentColor"/>
    </svg>
  )
}
