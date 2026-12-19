import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Notification3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 11.3333H14.6668V12.6666H1.3335V11.3333H2.66683V6.66659C2.66683 3.72107 5.05464 1.33325 8.00016 1.33325C10.9457 1.33325 13.3335 3.72107 13.3335 6.66659V11.3333ZM6.00016 13.9999H10.0002V15.3333H6.00016V13.9999Z" fill="currentColor"/>
    </svg>
  )
}
