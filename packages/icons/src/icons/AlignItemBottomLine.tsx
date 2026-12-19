import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemBottomLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 3.33333V10H4V3.33333H6ZM3.33333 2C2.96515 2 2.66667 2.29848 2.66667 2.66667V10.6667C2.66667 11.0349 2.96515 11.3333 3.33333 11.3333H6.66667C7.03487 11.3333 7.33333 11.0349 7.33333 10.6667V2.66667C7.33333 2.29848 7.03487 2 6.66667 2H3.33333ZM10 6V10H12V6H10ZM8.66667 5.33333C8.66667 4.96515 8.96513 4.66667 9.33333 4.66667H12.6667C13.0349 4.66667 13.3333 4.96515 13.3333 5.33333V10.6667C13.3333 11.0349 13.0349 11.3333 12.6667 11.3333H9.33333C8.96513 11.3333 8.66667 11.0349 8.66667 10.6667V5.33333ZM14 12.6667H2V14H14V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
