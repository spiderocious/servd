import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatVoiceFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.28612 12.714C2.07969 11.5075 1.3335 9.84085 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666H1.3335L3.28612 12.714ZM7.3335 3.99992V11.9999H8.66683V3.99992H7.3335ZM4.66683 5.99992V9.99992H6.00016V5.99992H4.66683ZM10.0002 5.99992V9.99992H11.3335V5.99992H10.0002Z" fill="currentColor"/>
    </svg>
  )
}
