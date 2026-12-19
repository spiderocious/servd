import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemBottomFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 2.66667C2.66667 2.29848 2.96515 2 3.33333 2H6.66667C7.03487 2 7.33333 2.29848 7.33333 2.66667V10.6667C7.33333 11.0349 7.03487 11.3333 6.66667 11.3333H3.33333C2.96515 11.3333 2.66667 11.0349 2.66667 10.6667V2.66667ZM9.33333 4.66667C8.96513 4.66667 8.66667 4.96515 8.66667 5.33333V10.6667C8.66667 11.0349 8.96513 11.3333 9.33333 11.3333H12.6667C13.0349 11.3333 13.3333 11.0349 13.3333 10.6667V5.33333C13.3333 4.96515 13.0349 4.66667 12.6667 4.66667H9.33333ZM14 12.6667H2V14H14V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
