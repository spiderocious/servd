import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HospitalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9998 13.3333H15.3332V14.6666H0.666504V13.3333H1.99984V1.99992C1.99984 1.63173 2.29832 1.33325 2.6665 1.33325H13.3332C13.7014 1.33325 13.9998 1.63173 13.9998 1.99992V13.3333ZM7.33317 5.33325H5.99984V6.66658H7.33317V7.99992H8.6665V6.66658H9.99984V5.33325H8.6665V3.99992H7.33317V5.33325ZM9.33317 13.3333H10.6665V9.33325H5.33317V13.3333H6.6665V10.6666H9.33317V13.3333Z" fill="currentColor"/>
    </svg>
  )
}
