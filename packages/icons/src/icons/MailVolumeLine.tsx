import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailVolumeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 9.66667V15.6667L11.1115 14H9.3335V11.3333H11.1115L13.3335 9.66667ZM14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.66667H13.3335V4.82467L8.04803 9.55867L2.66683 4.81V12.6667H8.00016V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM14.0002 11.3333C14.7366 11.3333 15.3335 11.9303 15.3335 12.6667C15.3335 13.3696 14.7896 13.9455 14.0997 13.9963L14.0002 14V11.3333ZM13.0002 3.33333H3.0075L8.04083 7.77467L13.0002 3.33333Z" fill="currentColor"/>
    </svg>
  )
}
