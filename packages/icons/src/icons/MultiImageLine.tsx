import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MultiImageLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 2C4.29864 2 4.00016 2.29848 4.00016 2.66667V4.66667H2.00016C1.63198 4.66667 1.3335 4.96515 1.3335 5.33333V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H11.3335C11.7017 14 12.0002 13.7015 12.0002 13.3333V11.3333H14.0002C14.3684 11.3333 14.6668 11.0349 14.6668 10.6667V2.66667C14.6668 2.29848 14.3684 2 14.0002 2H4.66683ZM11.3335 4.66667H5.3335V3.33333H13.3335V10H12.0002V5.33333C12.0002 4.96515 11.7017 4.66667 11.3335 4.66667ZM10.6668 6V10.4929L7.6609 7.76027L2.66683 12.4214V6H10.6668ZM7.67276 9.57307L10.6668 12.2949V12.6667H4.35818L7.67276 9.57307ZM4.66683 9C5.21912 9 5.66683 8.55227 5.66683 8C5.66683 7.44773 5.21912 7 4.66683 7C4.11454 7 3.66683 7.44773 3.66683 8C3.66683 8.55227 4.11454 9 4.66683 9Z" fill="currentColor"/>
    </svg>
  )
}
