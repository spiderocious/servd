import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemHorizontalCenterLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33317 2.66659V1.33325H8.6665V2.66659H12.6665C13.0347 2.66659 13.3332 2.96507 13.3332 3.33325V6.66658C13.3332 7.03478 13.0347 7.33325 12.6665 7.33325H8.6665V8.66658H11.3332C11.7014 8.66658 11.9998 8.96505 11.9998 9.33325V12.6666C11.9998 13.0348 11.7014 13.3333 11.3332 13.3333H8.6665V14.6666H7.33317V13.3333H4.6665C4.29832 13.3333 3.99984 13.0348 3.99984 12.6666V9.33325C3.99984 8.96505 4.29832 8.66658 4.6665 8.66658H7.33317V7.33325H3.33317C2.96498 7.33325 2.6665 7.03478 2.6665 6.66658V3.33325C2.6665 2.96507 2.96498 2.66659 3.33317 2.66659H7.33317ZM5.33317 9.99992V11.9999H10.6665V9.99992H5.33317ZM3.99984 5.99992H11.9998V3.99992H3.99984V5.99992Z" fill="currentColor"/>
    </svg>
  )
}
