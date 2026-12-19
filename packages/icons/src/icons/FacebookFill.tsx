import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FacebookFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33317 9.00004H10.9998L11.6665 6.33337H9.33317V5.00004C9.33317 4.31379 9.33317 3.66671 10.6665 3.66671H11.6665V1.42677C11.4494 1.39794 10.6285 1.33337 9.76177 1.33337C7.9521 1.33337 6.6665 2.43795 6.6665 4.46651V6.33337H4.6665V9.00004H6.6665V14.6667H9.33317V9.00004Z" fill="currentColor"/>
    </svg>
  )
}
