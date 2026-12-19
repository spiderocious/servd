import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailCloseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.89427C14.2498 8.74687 13.801 8.66667 13.3335 8.66667C11.1244 8.66667 9.3335 10.4575 9.3335 12.6667C9.3335 13.1342 9.4137 13.5829 9.5611 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.89427ZM8.04056 7.7886L3.76498 4.15847L2.90202 5.17487L8.0489 9.54473L13.1031 5.17077L12.2306 4.16256L8.04056 7.7886ZM14.2763 12.6667L15.6905 14.0809L14.7477 15.0237L13.3335 13.6095L11.9193 15.0237L10.9765 14.0809L12.3907 12.6667L10.9765 11.2525L11.9193 10.3097L13.3335 11.7239L14.7477 10.3097L15.6905 11.2525L14.2763 12.6667Z" fill="currentColor"/>
    </svg>
  )
}
