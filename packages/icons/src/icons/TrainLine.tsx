import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TrainLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.4667 13.3333L12.6667 14.3333V14.6667H3.33333V14.3333L4.53333 13.3333H3.33333C2.59695 13.3333 2 12.7364 2 12V4.66667C2 3.19391 3.19391 2 4.66667 2H11.3333C12.8061 2 14 3.19391 14 4.66667V12C14 12.7364 13.4031 13.3333 12.6667 13.3333H11.4667ZM4.66667 3.33333C3.93029 3.33333 3.33333 3.93029 3.33333 4.66667V12H12.6667V4.66667C12.6667 3.93029 12.0697 3.33333 11.3333 3.33333H4.66667ZM8 11.3333C7.2636 11.3333 6.66667 10.7364 6.66667 10C6.66667 9.2636 7.2636 8.66667 8 8.66667C8.7364 8.66667 9.33333 9.2636 9.33333 10C9.33333 10.7364 8.7364 11.3333 8 11.3333ZM4 4.66667H12V7.33333H4V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
