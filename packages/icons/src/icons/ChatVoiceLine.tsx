import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChatVoiceLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666H1.3335L3.28612 12.714C2.07969 11.5075 1.3335 9.84085 1.3335 7.99992ZM4.55245 13.3333H8.00016C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 9.43485 3.23432 10.7765 4.22893 11.7712L5.17174 12.714L4.55245 13.3333ZM7.3335 3.99992H8.66683V11.9999H7.3335V3.99992ZM4.66683 5.99992H6.00016V9.99992H4.66683V5.99992ZM10.0002 5.99992H11.3335V9.99992H10.0002V5.99992Z" fill="currentColor"/>
    </svg>
  )
}
