import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignVertically({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 7.33333H14V8.66667H2V7.33333ZM12 12V14H10.6667V12H8.66667L11.3333 9.33333L14 12H12ZM5.33333 12V14H4V12H2L4.66667 9.33333L7.33333 12H5.33333ZM12 4H14L11.3333 6.66667L8.66667 4H10.6667V2H12V4ZM5.33333 4H7.33333L4.66667 6.66667L2 4H4V2H5.33333V4Z" fill="currentColor"/>
    </svg>
  )
}
