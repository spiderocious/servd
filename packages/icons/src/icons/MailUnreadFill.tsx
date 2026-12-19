import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailUnreadFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#mailunreadfill__clip0_6117_22495)">
      <path d="M12.5356 5.66195C12.9777 5.87851 13.4747 6.00008 14.0002 6.00008C14.2285 6.00008 14.4514 5.97713 14.6668 5.9334V13.3334C14.6668 13.7016 14.3684 14.0001 14.0002 14.0001H2.00016C1.63198 14.0001 1.3335 13.7016 1.3335 13.3334V2.66675C1.3335 2.29856 1.63198 2.00008 2.00016 2.00008H10.7335C10.6898 2.21549 10.6668 2.43843 10.6668 2.66675C10.6668 3.49123 10.9662 4.24579 11.4621 4.82769L8.04056 7.78868L3.76498 4.15855L2.90202 5.17495L8.0489 9.54481L12.5356 5.66195ZM14.0002 4.66675C12.8956 4.66675 12.0002 3.77131 12.0002 2.66675C12.0002 1.56218 12.8956 0.666748 14.0002 0.666748C15.1048 0.666748 16.0002 1.56218 16.0002 2.66675C16.0002 3.77131 15.1048 4.66675 14.0002 4.66675Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="mailunreadfill__clip0_6117_22495">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
