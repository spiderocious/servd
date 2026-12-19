import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailStarLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.66667H13.3335V4.82528L8.04803 9.55867L2.66683 4.81063V12.6667H9.3335V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.66667ZM3.0078 3.33333L8.04143 7.77467L13.0008 3.33333H3.0078ZM13.0002 14.5L11.2368 15.4271L11.5736 13.4635L10.147 12.0729L12.1185 11.7865L13.0002 10L13.8818 11.7865L15.8534 12.0729L14.4268 13.4635L14.7635 15.4271L13.0002 14.5Z" fill="currentColor"/>
    </svg>
  )
}
