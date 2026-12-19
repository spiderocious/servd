import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Building4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 13.3333H15.3332V14.6666H0.666504V13.3333H1.99984V1.99992C1.99984 1.63173 2.29832 1.33325 2.6665 1.33325H13.3332C13.7014 1.33325 13.9998 1.63173 13.9998 1.99992V13.3333ZM12.6665 13.3333V2.66659H3.33317V13.3333H12.6665ZM5.33317 7.33325H7.33317V8.66658H5.33317V7.33325ZM5.33317 4.66658H7.33317V5.99992H5.33317V4.66658ZM5.33317 9.99992H7.33317V11.3333H5.33317V9.99992ZM8.6665 9.99992H10.6665V11.3333H8.6665V9.99992ZM8.6665 7.33325H10.6665V8.66658H8.6665V7.33325ZM8.6665 4.66658H10.6665V5.99992H8.6665V4.66658Z" fill="currentColor"/>
    </svg>
  )
}
