import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GridLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 6.66667H6.66667V9.33333H9.33333V6.66667ZM10.6667 6.66667V9.33333H12.6667V6.66667H10.6667ZM9.33333 12.6667V10.6667H6.66667V12.6667H9.33333ZM10.6667 12.6667H12.6667V10.6667H10.6667V12.6667ZM9.33333 3.33333H6.66667V5.33333H9.33333V3.33333ZM10.6667 3.33333V5.33333H12.6667V3.33333H10.6667ZM5.33333 6.66667H3.33333V9.33333H5.33333V6.66667ZM5.33333 12.6667V10.6667H3.33333V12.6667H5.33333ZM5.33333 3.33333H3.33333V5.33333H5.33333V3.33333ZM2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2Z" fill="currentColor"/>
    </svg>
  )
}
