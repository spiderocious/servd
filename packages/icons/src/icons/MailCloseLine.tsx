import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailCloseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 9.33333H13.3335V4.82528L8.04803 9.55867L2.66683 4.81063V12.6667H10.0002V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V9.33333ZM3.0078 3.33333L8.04143 7.77467L13.0008 3.33333H3.0078ZM14.2763 12.6667L15.6905 14.0809L14.7477 15.0237L13.3335 13.6095L11.9193 15.0237L10.9765 14.0809L12.3907 12.6667L10.9765 11.2525L11.9193 10.3097L13.3335 11.7239L14.7477 10.3097L15.6905 11.2525L14.2763 12.6667Z" fill="currentColor"/>
    </svg>
  )
}
