import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ClockwiseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 6.66667H15.3335L12.6668 10L10.0002 6.66667H12.0002V5.33333C12.0002 4.22877 11.1048 3.33333 10.0002 3.33333H7.3335V2H10.0002C11.8411 2 13.3335 3.49239 13.3335 5.33333V6.66667ZM8.66683 6C9.03503 6 9.3335 6.29848 9.3335 6.66667V13.3333C9.3335 13.7015 9.03503 14 8.66683 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V6.66667C1.3335 6.29848 1.63198 6 2.00016 6H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
