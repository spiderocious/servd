import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailUnreadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#mailunreadline__clip0_6117_22497)">
      <path d="M10.7335 2.00008C10.6898 2.21549 10.6668 2.43843 10.6668 2.66675C10.6668 2.89506 10.6898 3.11801 10.7335 3.33341H3.0078L8.04143 7.77475L11.4067 4.76102C11.691 5.11267 12.0454 5.40533 12.4487 5.61776L8.04803 9.55875L2.66683 4.81071V12.6667H13.3335V5.9334C13.5489 5.97713 13.7718 6.00008 14.0002 6.00008C14.2285 6.00008 14.4514 5.97713 14.6668 5.9334V13.3334C14.6668 13.7016 14.3684 14.0001 14.0002 14.0001H2.00016C1.63198 14.0001 1.3335 13.7016 1.3335 13.3334V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H10.7335ZM14.0002 0.666748C15.1048 0.666748 16.0002 1.56218 16.0002 2.66675C16.0002 3.77131 15.1048 4.66675 14.0002 4.66675C12.8956 4.66675 12.0002 3.77131 12.0002 2.66675C12.0002 1.56218 12.8956 0.666748 14.0002 0.666748Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="mailunreadline__clip0_6117_22497">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
