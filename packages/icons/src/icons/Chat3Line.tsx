import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Chat3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.86094 13.8827L1.3335 14.6666L2.11737 11.1391C1.61712 10.2037 1.3335 9.13492 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C6.86516 14.6666 5.79643 14.383 4.86094 13.8827ZM5.054 12.4739L5.48968 12.7069C6.25515 13.1163 7.1105 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 8.88959 2.88382 9.74492 3.29316 10.5104L3.52614 10.9461L3.0896 12.9105L5.054 12.4739Z" fill="currentColor"/>
    </svg>
  )
}
