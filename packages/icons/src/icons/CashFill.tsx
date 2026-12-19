import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CashFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 2.66862H14.0031C14.3713 2.66862 14.6698 2.9671 14.6698 3.33529V12.6686C14.6698 13.0368 14.3713 13.3353 14.0031 13.3353H2.00309C1.63491 13.3353 1.33643 13.0368 1.33643 12.6686V3.33529C1.33643 2.9671 1.63491 2.66862 2.00309 2.66862ZM4.33342 4H2.66675V5.66667C3.58723 5.66667 4.33342 4.92048 4.33342 4ZM11.6668 4C11.6668 4.92048 12.413 5.66667 13.3334 5.66667V4H11.6668ZM2.66675 10.3333V12H4.33342C4.33342 11.0795 3.58723 10.3333 2.66675 10.3333ZM11.6668 12H13.3334V10.3333C12.413 10.3333 11.6668 11.0795 11.6668 12ZM8.00011 10.6667C9.47284 10.6667 10.6668 9.47274 10.6668 8C10.6668 6.52724 9.47284 5.33334 8.00011 5.33334C6.52733 5.33334 5.33342 6.52724 5.33342 8C5.33342 9.47274 6.52733 10.6667 8.00011 10.6667Z" fill="currentColor"/>
    </svg>
  )
}
