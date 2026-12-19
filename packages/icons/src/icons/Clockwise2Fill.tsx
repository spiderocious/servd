import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Clockwise2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 2.66675V0.666748L10 3.33341L6.66667 6.00008V4.00008H5.33333C4.22877 4.00008 3.33333 4.89551 3.33333 6.00008V8.66675H2V6.00008C2 4.15913 3.49239 2.66675 5.33333 2.66675H6.66667ZM6 7.33342C6 6.96521 6.29848 6.66675 6.66667 6.66675H13.3333C13.7015 6.66675 14 6.96521 14 7.33342V14.0001C14 14.3683 13.7015 14.6667 13.3333 14.6667H6.66667C6.29848 14.6667 6 14.3683 6 14.0001V7.33342Z" fill="currentColor"/>
    </svg>
  )
}
