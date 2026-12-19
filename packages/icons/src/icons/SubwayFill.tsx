import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SubwayFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.4667 13.3333L12.6667 14.3333V14.6667H3.33333V14.3333L4.53333 13.3333H3.33333C2.59695 13.3333 2 12.7364 2 12V4.66667C2 3.19391 3.19391 2 4.66667 2H11.3333C12.8061 2 14 3.19391 14 4.66667V12C14 12.7364 13.4031 13.3333 12.6667 13.3333H11.4667ZM7.33333 8V3.33333H4.66667C3.93029 3.33333 3.33333 3.93029 3.33333 4.66667V8H7.33333ZM8.66667 8H12.6667V4.66667C12.6667 3.93029 12.0697 3.33333 11.3333 3.33333H8.66667V8ZM5 12C5.55229 12 6 11.5523 6 11C6 10.4477 5.55229 10 5 10C4.44771 10 4 10.4477 4 11C4 11.5523 4.44771 12 5 12ZM11 12C11.5523 12 12 11.5523 12 11C12 10.4477 11.5523 10 11 10C10.4477 10 10 10.4477 10 11C10 11.5523 10.4477 12 11 12Z" fill="currentColor"/>
    </svg>
  )
}
