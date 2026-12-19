import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatHistoryFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.8655 14.6666 5.797 14.3831 4.86169 13.8831L1.3335 14.6666L2.11769 11.1397C1.61724 10.2041 1.3335 9.13512 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM8.66683 4.66658H7.3335V9.33325H11.3335V7.99992H8.66683V4.66658Z" fill="currentColor"/>
    </svg>
  )
}
