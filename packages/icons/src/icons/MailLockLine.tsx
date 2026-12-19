import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailLockLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 4.82528L8.04803 9.55867L2.66683 4.81063V12.6667H8.66683V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V7.33333H13.3335V4.82528ZM13.0008 3.33333H3.0078L8.04143 7.77467L13.0008 3.33333ZM14.6668 11.3333H15.3335V14.6667H10.0002V11.3333H10.6668V10.6667C10.6668 9.56207 11.5622 8.66667 12.6668 8.66667C13.7714 8.66667 14.6668 9.56207 14.6668 10.6667V11.3333ZM13.3335 11.3333V10.6667C13.3335 10.2985 13.035 10 12.6668 10C12.2986 10 12.0002 10.2985 12.0002 10.6667V11.3333H13.3335Z" fill="currentColor"/>
    </svg>
  )
}
