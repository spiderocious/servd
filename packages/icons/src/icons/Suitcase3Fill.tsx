import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Suitcase3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 0.666748C10.3682 0.666748 10.6667 0.965228 10.6667 1.33341V4.66675H11.3333V4.00008H12.6667V4.66675H13.3333C13.7015 4.66675 14 4.96523 14 5.33342V13.3334C14 13.7016 13.7015 14.0001 13.3333 14.0001H12.6667V14.6667H11.3333V14.0001H4.66667V14.6667H3.33333V14.0001H2.66667C2.29848 14.0001 2 13.7016 2 13.3334V5.33342C2 4.96523 2.29848 4.66675 2.66667 4.66675H3.33333V4.00008H4.66667V4.66675H5.33333V1.33341C5.33333 0.965228 5.63181 0.666748 6 0.666748H10ZM6 6.66675H4.66667V12.0001H6V6.66675ZM8.66667 6.66675H7.33333V12.0001H8.66667V6.66675ZM11.3333 6.66675H10V12.0001H11.3333V6.66675ZM9.33333 2.00008H6.66667V4.66675H9.33333V2.00008Z" fill="currentColor"/>
    </svg>
  )
}
