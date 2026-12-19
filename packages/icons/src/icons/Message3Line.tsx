import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Message3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 5.99583C1.3335 3.78899 3.11786 2 5.33394 2H10.6664C12.8758 2 14.6668 3.79652 14.6668 5.99583V14H5.33394C3.12456 14 1.3335 12.2035 1.3335 10.0042V5.99583ZM13.3335 12.6667V5.99583C13.3335 4.53026 12.1368 3.33333 10.6664 3.33333H5.33394C3.85655 3.33333 2.66683 4.52305 2.66683 5.99583V10.0042C2.66683 11.4697 3.86358 12.6667 5.33394 12.6667H13.3335ZM9.3335 7.33333H10.6668V8.66667H9.3335V7.33333ZM5.3335 7.33333H6.66683V8.66667H5.3335V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
