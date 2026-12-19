import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FocusFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.6802 1.33325 14.6668 4.31992 14.6668 7.99992C14.6668 11.6799 11.6802 14.6666 8.00016 14.6666C4.32016 14.6666 1.3335 11.6799 1.3335 7.99992C1.3335 4.31992 4.32016 1.33325 8.00016 1.33325ZM8.00016 6.33325C7.0797 6.33325 6.3335 7.07945 6.3335 7.99992C6.3335 8.92038 7.0797 9.66658 8.00016 9.66658C8.92063 9.66658 9.66683 8.92038 9.66683 7.99992C9.66683 7.07945 8.92063 6.33325 8.00016 6.33325Z" fill="currentColor"/>
    </svg>
  )
}
