import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatSmile2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.86094 13.8827L1.3335 14.6666L2.11737 11.1391C1.61712 10.2037 1.3335 9.13492 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.86516 14.6666 5.79643 14.383 4.86094 13.8827ZM4.66683 7.99992C4.66683 9.84085 6.15922 11.3333 8.00016 11.3333C9.8411 11.3333 11.3335 9.84085 11.3335 7.99992H10.0002C10.0002 9.10452 9.10476 9.99992 8.00016 9.99992C6.89556 9.99992 6.00016 9.10452 6.00016 7.99992H4.66683Z" fill="currentColor"/>
    </svg>
  )
}
