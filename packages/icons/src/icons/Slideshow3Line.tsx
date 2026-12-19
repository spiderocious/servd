import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Slideshow3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 12V13.3333H11.3335V14.6667H4.66683V13.3333H7.3335V12H2.00016C1.63198 12 1.3335 11.7015 1.3335 11.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V11.3333C14.6668 11.7015 14.3684 12 14.0002 12H8.66683ZM2.66683 3.33333V10.6667H13.3335V3.33333H2.66683ZM6.66683 5L10.0002 7L6.66683 9V5Z" fill="currentColor"/>
    </svg>
  )
}
