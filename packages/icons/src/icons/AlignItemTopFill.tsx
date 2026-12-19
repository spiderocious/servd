import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemTopFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2H2V3.33333H14V2ZM9.33333 4.66667C8.96513 4.66667 8.66667 4.96515 8.66667 5.33333V10.6667C8.66667 11.0349 8.96513 11.3333 9.33333 11.3333H12.6667C13.0349 11.3333 13.3333 11.0349 13.3333 10.6667V5.33333C13.3333 4.96515 13.0349 4.66667 12.6667 4.66667H9.33333ZM2.66667 5.33333C2.66667 4.96515 2.96515 4.66667 3.33333 4.66667H6.66667C7.03487 4.66667 7.33333 4.96515 7.33333 5.33333V13.3333C7.33333 13.7015 7.03487 14 6.66667 14H3.33333C2.96515 14 2.66667 13.7015 2.66667 13.3333V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
