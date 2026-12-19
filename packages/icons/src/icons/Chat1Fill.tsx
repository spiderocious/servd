import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Chat1Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66683 2H9.3335C12.279 2 14.6668 4.38781 14.6668 7.33333C14.6668 10.2789 12.279 12.6667 9.3335 12.6667V15C6.00016 13.6667 1.3335 11.6667 1.3335 7.33333C1.3335 4.38781 3.72131 2 6.66683 2Z" fill="currentColor"/>
    </svg>
  )
}
