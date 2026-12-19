import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TextDirectionR({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 3.33333V10H6V7.33333C4.52724 7.33333 3.33333 6.13943 3.33333 4.66667C3.33333 3.19391 4.52724 2 6 2H11.3333V3.33333H10V10H8.66667V3.33333H7.33333ZM6 3.33333C5.26362 3.33333 4.66667 3.93029 4.66667 4.66667C4.66667 5.40305 5.26362 6 6 6V3.33333ZM4.66667 11.3333H12.6667V12.6667H4.66667V14.3333L2 12L4.66667 9.66667V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
