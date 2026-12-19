import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NotificationSnoozeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 11.3333H13.3335V6.66659C13.3335 3.72107 10.9457 1.33325 8.00016 1.33325C5.05464 1.33325 2.66683 3.72107 2.66683 6.66659V11.3333H1.3335V12.6666H14.6668V11.3333ZM10.0002 15.3333V13.9999H6.00016V15.3333H10.0002ZM6.00016 5.99992V4.66659H10.0002V6.27606L7.60963 8.66659H10.0002V9.99992H6.00016V8.39045L8.3907 5.99992H6.00016Z" fill="currentColor"/>
    </svg>
  )
}
