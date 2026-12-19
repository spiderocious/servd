import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GridFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 6.66667V9.33333H6.66667V6.66667H9.33333ZM10.6667 6.66667H14V9.33333H10.6667V6.66667ZM9.33333 14H6.66667V10.6667H9.33333V14ZM10.6667 14V10.6667H14V13.3333C14 13.7015 13.7015 14 13.3333 14H10.6667ZM9.33333 2V5.33333H6.66667V2H9.33333ZM10.6667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V5.33333H10.6667V2ZM5.33333 6.66667V9.33333H2V6.66667H5.33333ZM5.33333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V10.6667H5.33333V14ZM5.33333 2V5.33333H2V2.66667C2 2.29848 2.29848 2 2.66667 2H5.33333Z" fill="currentColor"/>
    </svg>
  )
}
