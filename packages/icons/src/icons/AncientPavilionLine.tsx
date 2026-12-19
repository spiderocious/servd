import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AncientPavilionLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.01074 5.25111C1.12014 6.5531 2.05963 7.63459 3.33354 7.92492V12.6675H2.0002V14.0008H14.0002V12.6675H12.6669V7.92492C13.9408 7.63459 14.8803 6.5531 14.9896 5.25111C14.6627 5.30577 14.3317 5.33325 14.0002 5.33325C11.4575 5.33325 9.1909 3.73053 8.34336 1.33325H7.65703C6.80949 3.73053 4.5429 5.33325 2.0002 5.33325C1.66868 5.33325 1.33773 5.30577 1.01074 5.25111ZM11.3336 12.6675H4.66687V7.99992H11.3336V12.6675ZM12.3706 6.62491L12.1877 6.66659H3.81268L3.62984 6.62491C3.53913 6.60424 3.45222 6.57721 3.36913 6.54383C4.39358 6.35471 5.34857 5.94707 6.23412 5.32089C6.9385 4.82279 7.52723 4.23717 8.00023 3.56402C8.47323 4.23717 9.0619 4.82279 9.7663 5.32089C10.6518 5.94707 11.6068 6.35471 12.6313 6.54383C12.5482 6.57721 12.4613 6.60424 12.3706 6.62491Z" fill="currentColor"/>
    </svg>
  )
}
