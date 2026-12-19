import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListOrdered2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.83333 2.33333H3.14472L2.1665 2.59544V3.63054L2.83318 3.45188L2.83329 5.66666H1.99984V6.66666H4.6665V5.66666H3.83333V2.33333ZM6.6665 2.66666H13.9998V3.99999H6.6665V2.66666ZM6.6665 7.33333H13.9998V8.66666H6.6665V7.33333ZM6.6665 12H13.9998V13.3333H6.6665V12ZM1.9165 10.4167C1.9165 9.63426 2.55076 9 3.33317 9C4.11558 9 4.74984 9.63426 4.74984 10.4167C4.74984 10.7404 4.64106 11.0391 4.45815 11.2778L4.45498 11.2819L3.54375 12.3333H4.6665V13.3333H1.99992L1.99956 12.5857L3.64764 10.69C3.71137 10.6168 3.74984 10.5214 3.74984 10.4167C3.74984 10.1865 3.56329 10 3.33317 10C3.11569 10 2.93699 10.1667 2.91815 10.3792L2.9099 10.5833H1.9165V10.4167Z" fill="currentColor"/>
    </svg>
  )
}
