import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForward2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12.6665H13.3335V9.33321H14.6668V13.3332C14.6668 13.7014 14.3684 13.9999 14.0002 13.9999H2.00016C1.63198 13.9999 1.3335 13.7014 1.3335 13.3332V9.33321H2.66683V12.6665ZM10.7812 4.66655L8.14803 2.03339L9.09083 1.09058L13.3335 5.33322L9.09083 9.57588L8.14803 8.63308L10.7812 5.99988H3.3335V4.66655H10.7812Z" fill="currentColor"/>
    </svg>
  )
}
