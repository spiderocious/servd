import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatUnreadLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#chatunreadline__clip0_6117_22782)">
      <path d="M14.0002 4.66675C15.1048 4.66675 16.0002 3.77131 16.0002 2.66675C16.0002 1.56218 15.1048 0.666748 14.0002 0.666748C12.8956 0.666748 12.0002 1.56218 12.0002 2.66675C12.0002 3.77131 12.8956 4.66675 14.0002 4.66675ZM14.6668 12.0001V5.9334C14.4514 5.97713 14.2285 6.00008 14.0002 6.00008C13.7718 6.00008 13.5489 5.97713 13.3335 5.9334V11.3334H3.84204L2.66683 12.2568V3.33341H10.7335C10.6898 3.11801 10.6668 2.89506 10.6668 2.66675C10.6668 2.43843 10.6898 2.21549 10.7335 2.00008H2.00016C1.63198 2.00008 1.3335 2.29856 1.3335 2.66675V15.0001L4.3032 12.6667H14.0002C14.3684 12.6667 14.6668 12.3683 14.6668 12.0001Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="chatunreadline__clip0_6117_22782">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
