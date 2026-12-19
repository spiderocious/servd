import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 14V2H14V14H12.6667ZM6 10H10V12H6V10ZM5.33333 8.66667C4.96515 8.66667 4.66667 8.96513 4.66667 9.33333V12.6667C4.66667 13.0349 4.96515 13.3333 5.33333 13.3333H10.6667C11.0349 13.3333 11.3333 13.0349 11.3333 12.6667V9.33333C11.3333 8.96513 11.0349 8.66667 10.6667 8.66667H5.33333ZM3.33333 6H10V4H3.33333V6ZM2 3.33333C2 2.96515 2.29848 2.66667 2.66667 2.66667H10.6667C11.0349 2.66667 11.3333 2.96515 11.3333 3.33333V6.66667C11.3333 7.03487 11.0349 7.33333 10.6667 7.33333H2.66667C2.29848 7.33333 2 7.03487 2 6.66667V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
