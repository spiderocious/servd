import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Message3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 5.99583C1.3335 3.78899 3.11786 2 5.33394 2H10.6664C12.8758 2 14.6668 3.79652 14.6668 5.99583V14H5.33394C3.12456 14 1.3335 12.2035 1.3335 10.0042V5.99583ZM9.3335 7.33333V8.66667H10.6668V7.33333H9.3335ZM5.3335 7.33333V8.66667H6.66683V7.33333H5.3335Z" fill="currentColor"/>
    </svg>
  )
}
