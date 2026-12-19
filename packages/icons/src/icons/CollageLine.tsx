import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollageLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2.07104C13.7015 2.07104 14 2.36952 14 2.73771V13.4044C14 13.7726 13.7015 14.0711 13.3333 14.0711H2.66667C2.29848 14.0711 2 13.7726 2 13.4044V2.73771C2 2.36952 2.29848 2.07104 2.66667 2.07104H13.3333ZM7.4592 8.84332L3.33333 9.57038V12.7377H8.14533L7.4592 8.84332ZM12.6667 3.40438H7.854L9.49933 12.7377H12.6667V3.40438ZM6.5 3.40438H3.33333V8.21638L7.22767 7.53025L6.5 3.40438Z" fill="currentColor"/>
    </svg>
  )
}
