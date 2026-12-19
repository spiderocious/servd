import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PinyinInput({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.956 2.02393L13.1107 2.6906L12.354 4H14V5.33333H12.6667V8H14V9.33333H12.6667V14H11.3333V9.33333L9.27713 9.3336C9.06093 11.2415 8.2348 12.9291 7.03107 14.1289L5.98907 13.2822C7.00207 12.3231 7.72007 10.9339 7.93387 9.33393L6.66667 9.33333V8L8 7.99933V5.33333H6.66667V4H8.31133L7.556 2.6906L8.71067 2.02393L9.85133 4H10.814L11.956 2.02393ZM3.33333 9.202L2 9.55933V8.17867L3.33333 7.82133V5.33333H2V4H3.33333V2H4.66667V4H6V5.33333H4.66667V7.46467L6 7.10733V8.48733L4.66667 8.84467V12.3333C4.66667 13.2538 3.92047 14 3 14H2V12.6667H3C3.16364 12.6667 3.29974 12.5487 3.32796 12.3933L3.33333 12.3333V9.202ZM11.3333 5.33333H9.33333V8H11.3333V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
