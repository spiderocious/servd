import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Plug2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 11.9999V13.3333H12.6665V14.6666H8.6665C7.9301 14.6666 7.33317 14.0697 7.33317 13.3333V11.9999H5.33317C3.86041 11.9999 2.6665 10.806 2.6665 9.33325V6.66658H13.3332V9.33325C13.3332 10.806 12.1392 11.9999 10.6665 11.9999H8.6665ZM11.3332 3.99992H12.6665C13.0347 3.99992 13.3332 4.2984 13.3332 4.66658V5.99992H2.6665V4.66658C2.6665 4.2984 2.96498 3.99992 3.33317 3.99992H4.6665V1.33325H5.99984V3.99992H9.99984V1.33325H11.3332V3.99992ZM7.99984 9.66658C8.36804 9.66658 8.6665 9.36812 8.6665 8.99992C8.6665 8.63172 8.36804 8.33325 7.99984 8.33325C7.63164 8.33325 7.33317 8.63172 7.33317 8.99992C7.33317 9.36812 7.63164 9.66658 7.99984 9.66658ZM7.33317 1.33325H8.6665V3.33325H7.33317V1.33325Z" fill="currentColor"/>
    </svg>
  )
}
