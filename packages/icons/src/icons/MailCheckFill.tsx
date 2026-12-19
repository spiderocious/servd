import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailCheckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 8.89427C14.2498 8.74687 13.801 8.66667 13.3335 8.66667C11.1244 8.66667 9.3335 10.4575 9.3335 12.6667C9.3335 13.1342 9.4137 13.5829 9.5611 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V8.89427ZM8.04056 7.7886L3.76498 4.15847L2.90202 5.17487L8.0489 9.54473L13.1031 5.17077L12.2306 4.16256L8.04056 7.7886ZM12.6668 14.6667L10.3098 12.3097L11.2526 11.3669L12.6668 12.7811L15.0238 10.424L15.9666 11.3669L12.6668 14.6667Z" fill="currentColor"/>
    </svg>
  )
}
