import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NotificationSnoozeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 11.3333H13.3335V6.66659C13.3335 3.72107 10.9457 1.33325 8.00016 1.33325C5.05464 1.33325 2.66683 3.72107 2.66683 6.66659V11.3333H1.3335V12.6666H14.6668V11.3333ZM12.0002 6.66659V11.3333H4.00016V6.66659C4.00016 4.45745 5.79102 2.66659 8.00016 2.66659C10.2093 2.66659 12.0002 4.45745 12.0002 6.66659ZM10.0002 15.3333V13.9999H6.00016V15.3333H10.0002ZM6.00016 5.99992H8.3907L6.00016 8.39045V9.99992H10.0002V8.66659H7.60963L10.0002 6.27606V4.66659H6.00016V5.99992Z" fill="currentColor"/>
    </svg>
  )
}
