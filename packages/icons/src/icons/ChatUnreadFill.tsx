import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatUnreadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#chatunreadfill__clip0_6117_22780)">
      <path d="M14.0002 4.66675C15.1048 4.66675 16.0002 3.77131 16.0002 2.66675C16.0002 1.56218 15.1048 0.666748 14.0002 0.666748C12.8956 0.666748 12.0002 1.56218 12.0002 2.66675C12.0002 3.77131 12.8956 4.66675 14.0002 4.66675ZM14.0002 6.00008C14.2285 6.00008 14.4514 5.97713 14.6668 5.9334V12.0001C14.6668 12.3683 14.3684 12.6667 14.0002 12.6667H4.3032L1.3335 15.0001V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H10.7335C10.6898 2.21549 10.6668 2.43843 10.6668 2.66675C10.6668 4.50769 12.1592 6.00008 14.0002 6.00008Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="chatunreadfill__clip0_6117_22780">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
