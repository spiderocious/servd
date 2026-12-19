import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemTopLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2H2V3.33333H14V2ZM10 6V10H12V6H10ZM8.66667 5.33333C8.66667 4.96515 8.96513 4.66667 9.33333 4.66667H12.6667C13.0349 4.66667 13.3333 4.96515 13.3333 5.33333V10.6667C13.3333 11.0349 13.0349 11.3333 12.6667 11.3333H9.33333C8.96513 11.3333 8.66667 11.0349 8.66667 10.6667V5.33333ZM6 6V12.6667H4V6H6ZM3.33333 4.66667C2.96515 4.66667 2.66667 4.96515 2.66667 5.33333V13.3333C2.66667 13.7015 2.96515 14 3.33333 14H6.66667C7.03487 14 7.33333 13.7015 7.33333 13.3333V5.33333C7.33333 4.96515 7.03487 4.66667 6.66667 4.66667H3.33333Z" fill="currentColor"/>
    </svg>
  )
}
