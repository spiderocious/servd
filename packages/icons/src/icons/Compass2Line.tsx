import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Compass2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0834 2.08831L10.0833 3.08837C9.44336 2.81679 8.73936 2.66659 8.00016 2.66659C5.0535 2.66659 2.66683 5.05325 2.66683 7.99992C2.66683 10.9466 5.0535 13.3333 8.00016 13.3333C10.9468 13.3333 13.3335 10.9466 13.3335 7.99992C13.3335 7.26072 13.1833 6.5567 12.9117 5.91679L13.9118 4.91673C14.394 5.83893 14.6668 6.88778 14.6668 7.99992C14.6668 11.6799 11.6802 14.6666 8.00016 14.6666C4.32016 14.6666 1.3335 11.6799 1.3335 7.99992C1.3335 4.31992 4.32016 1.33325 8.00016 1.33325C9.1123 1.33325 10.1612 1.60604 11.0834 2.08831ZM12.2428 2.81447L13.1856 3.75728L8.00016 8.94272L7.05736 7.99992L12.2428 2.81447Z" fill="currentColor"/>
    </svg>
  )
}
