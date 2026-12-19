import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BankCard2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6698 7.3332V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V7.3332H14.6698ZM14.6698 4.66653H1.33643V2.66653C1.33643 2.29834 1.63491 1.99986 2.00309 1.99986H14.0031C14.3713 1.99986 14.6698 2.29834 14.6698 2.66653V4.66653Z" fill="currentColor"/>
    </svg>
  )
}
