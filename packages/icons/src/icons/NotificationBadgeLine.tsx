import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NotificationBadgeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.89427 2.66659C8.74687 3.08363 8.66667 3.53241 8.66667 3.99992H3.33333V13.3333H12.6667V7.99992C13.1342 7.99992 13.5829 7.91972 14 7.77232V13.9999C14 14.3681 13.7015 14.6666 13.3333 14.6666H2.66667C2.29848 14.6666 2 14.3681 2 13.9999V3.33325C2 2.96507 2.29848 2.66659 2.66667 2.66659H8.89427ZM12.6667 5.33325C13.4031 5.33325 14 4.7363 14 3.99992C14 3.26354 13.4031 2.66659 12.6667 2.66659C11.9303 2.66659 11.3333 3.26354 11.3333 3.99992C11.3333 4.7363 11.9303 5.33325 12.6667 5.33325ZM12.6667 6.66658C11.1939 6.66658 10 5.47268 10 3.99992C10 2.52716 11.1939 1.33325 12.6667 1.33325C14.1394 1.33325 15.3333 2.52716 15.3333 3.99992C15.3333 5.47268 14.1394 6.66658 12.6667 6.66658Z" fill="currentColor"/>
    </svg>
  )
}
