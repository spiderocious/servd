import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function XtzLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 4.00001V1.33334H4.66667V4.00001H3V5.33334H4.66667V8.66668C4.66667 10.1394 5.86057 11.3333 7.33333 11.3333C8.01587 11.3333 8.63993 11.076 9.11127 10.6541L8.22207 9.66068C7.98573 9.87221 7.67527 10 7.33333 10C6.59695 10 6 9.40308 6 8.66668V5.33334H10.4166L7.66667 7.98328V9.00001H8.33333C10.3781 9.00001 11.6667 10.4528 11.6667 11.6667C11.6667 12.9218 10.5818 14 9.16667 14C7.9516 14 6.9712 13.1985 6.7268 12.1781L5.43014 12.4886C5.82571 14.1401 7.3676 15.3333 9.16667 15.3333C11.2493 15.3333 13 13.7252 13 11.6667C13 9.95654 11.6439 8.37888 9.72427 7.85221L12.6667 5.01674V4.00001H6Z" fill="currentColor"/>
    </svg>
  )
}
