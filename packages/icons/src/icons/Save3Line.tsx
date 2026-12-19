import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Save3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 12.6667H12.6667V4.55229L11.4477 3.33333H10.6667V6H4.66667V3.33333H3.33333V12.6667H4V8H12V12.6667ZM2.66667 2H12L13.8047 3.80474C13.9297 3.92976 14 4.09933 14 4.27614V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2ZM5.33333 9.33333V12.6667H10.6667V9.33333H5.33333Z" fill="currentColor"/>
    </svg>
  )
}
