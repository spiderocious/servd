import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MultiImageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 2.66667C4.00016 2.29848 4.29864 2 4.66683 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V10.6667C14.6668 11.0349 14.3684 11.3333 14.0002 11.3333H12.0002V13.3333C12.0002 13.7015 11.7017 14 11.3335 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V5.33333C1.3335 4.96515 1.63198 4.66667 2.00016 4.66667H4.00016V2.66667ZM5.3335 4.66667H11.3335C11.7017 4.66667 12.0002 4.96515 12.0002 5.33333V10H13.3335V3.33333H5.3335V4.66667ZM10.6668 10.4929V6H2.66683V12.4214L7.6609 7.76027L10.6668 10.4929ZM4.66683 9C5.21912 9 5.66683 8.55227 5.66683 8C5.66683 7.44773 5.21912 7 4.66683 7C4.11454 7 3.66683 7.44773 3.66683 8C3.66683 8.55227 4.11454 9 4.66683 9Z" fill="currentColor"/>
    </svg>
  )
}
