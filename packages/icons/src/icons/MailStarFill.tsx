import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MailStarFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 9.36267C14.1594 9.1298 13.595 9 13.0002 9C10.791 9 9.00016 10.7909 9.00016 13C9.00016 13.3453 9.0439 13.6804 9.12616 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V9.36267ZM8.04056 7.7886L3.76498 4.15847L2.90202 5.17487L8.0489 9.54473L13.1031 5.17077L12.2306 4.16256L8.04056 7.7886ZM13.0002 14.5L11.2368 15.4271L11.5736 13.4635L10.147 12.0729L12.1185 11.7865L13.0002 10L13.8818 11.7865L15.8534 12.0729L14.4268 13.4635L14.7635 15.4271L13.0002 14.5Z" fill="currentColor"/>
    </svg>
  )
}
