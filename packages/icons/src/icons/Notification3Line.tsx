import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Notification3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 11.3333H14.6668V12.6666H1.3335V11.3333H2.66683V6.66659C2.66683 3.72107 5.05464 1.33325 8.00016 1.33325C10.9457 1.33325 13.3335 3.72107 13.3335 6.66659V11.3333ZM12.0002 11.3333V6.66659C12.0002 4.45745 10.2093 2.66659 8.00016 2.66659C5.79102 2.66659 4.00016 4.45745 4.00016 6.66659V11.3333H12.0002ZM6.00016 13.9999H10.0002V15.3333H6.00016V13.9999Z" fill="currentColor"/>
    </svg>
  )
}
