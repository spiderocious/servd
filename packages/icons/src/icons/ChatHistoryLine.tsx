import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatHistoryLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.8655 14.6666 5.797 14.3831 4.86169 13.8831L1.3335 14.6666L2.11769 11.1397C1.61724 10.2041 1.3335 9.13512 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 8.88972 2.88392 9.74532 3.29341 10.5109L3.52651 10.9467L3.0898 12.9108L5.05476 12.4745L5.49028 12.7073C6.2556 13.1164 7.11076 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659ZM8.66683 4.66658V7.99992H11.3335V9.33325H7.3335V4.66658H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
