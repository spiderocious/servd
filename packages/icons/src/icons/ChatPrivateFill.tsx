import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatPrivateFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.8655 14.6666 5.797 14.3831 4.86169 13.8831L1.3335 14.6666L2.11769 11.1397C1.61724 10.2041 1.3335 9.13512 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM8.00016 4.66658C6.93503 4.66658 6.00016 5.55992 6.00016 6.66658V7.33325H5.3335V10.6666H10.6668V7.33325H10.0002V6.66658C10.0002 5.56202 9.10476 4.66658 8.00016 4.66658ZM9.3335 8.66658V9.33325H6.66683V8.66658H9.3335ZM8.00016 5.99992C8.31763 5.99992 8.66683 6.32658 8.66683 6.66658V7.33325H7.3335V6.66658C7.3335 6.32658 7.6583 5.99992 8.00016 5.99992Z" fill="currentColor"/>
    </svg>
  )
}
