import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AddLargeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6669 7.33327L14.667 7.33314V8.66647L8.6669 8.6666V14.6665H7.33356V8.6666L1.33352 8.66674L1.3335 7.3334L7.33356 7.33327L7.3335 1.3335L8.66683 1.3335L8.6669 7.33327Z" fill="currentColor"/>
    </svg>
  )
}
