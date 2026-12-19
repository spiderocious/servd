import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Notification2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 13.3333H1.3335V11.9999H2.00016V7.35418C2.00016 4.02891 4.68646 1.33325 8.00016 1.33325C11.3139 1.33325 14.0002 4.02891 14.0002 7.35418V11.9999H14.6668V13.3333ZM3.3335 11.9999H12.6668V7.35418C12.6668 4.76529 10.5775 2.66659 8.00016 2.66659C5.42284 2.66659 3.3335 4.76529 3.3335 7.35418V11.9999ZM6.3335 13.9999H9.66683C9.66683 14.9204 8.92063 15.6666 8.00016 15.6666C7.0797 15.6666 6.3335 14.9204 6.3335 13.9999Z" fill="currentColor"/>
    </svg>
  )
}
