import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SwitchLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.0005 2V14H5.06715C3.37348 14 2.00049 12.627 2.00049 10.9333V5.06667C2.00049 3.37299 3.37348 2 5.06715 2H8.0005ZM6.66717 3.33333H5.06715C4.10986 3.33333 3.33382 4.10937 3.33382 5.06667V10.9333C3.33382 11.8906 4.10986 12.6667 5.06715 12.6667H6.66717V3.33333ZM5.00049 6.66667C4.4482 6.66667 4.00049 6.21895 4.00049 5.66667C4.00049 5.11438 4.4482 4.66667 5.00049 4.66667C5.55277 4.66667 6.00049 5.11438 6.00049 5.66667C6.00049 6.21895 5.55277 6.66667 5.00049 6.66667ZM9.33384 2H10.9338C12.6275 2 14.0005 3.37299 14.0005 5.06667V10.9333C14.0005 12.627 12.6275 14 10.9338 14H9.33384V2ZM11.3338 9.8C11.9966 9.8 12.5338 9.26273 12.5338 8.6C12.5338 7.93727 11.9966 7.4 11.3338 7.4C10.6711 7.4 10.1338 7.93727 10.1338 8.6C10.1338 9.26273 10.6711 9.8 11.3338 9.8Z" fill="currentColor"/>
    </svg>
  )
}
