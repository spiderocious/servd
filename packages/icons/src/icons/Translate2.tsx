import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Translate2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.3335 6.66666L15.2668 14H13.8302L13.0295 12H10.3028L9.5035 14H8.0675L11.0002 6.66666H12.3335ZM6.66683 1.33333V2.66666H10.6668V3.99999L9.35496 4.00039C8.8285 5.57744 7.99936 7.00379 6.94116 8.20066C7.4231 8.63046 7.94483 9.01173 8.4985 9.3386L7.9981 10.5903C7.28263 10.1854 6.61312 9.7016 5.9999 9.14993C4.80952 10.2213 3.40626 11.0369 1.8661 11.5156L1.50854 10.2295C2.82583 9.81353 4.03045 9.1158 5.06044 8.2014C4.30868 7.35206 3.67265 6.38656 3.17844 5.33352L4.67139 5.33358C5.04695 6.0259 5.49336 6.66886 5.99994 7.25133C6.81903 6.31005 7.4805 5.21077 7.93983 4.00067L1.3335 3.99999V2.66666H5.3335V1.33333H6.66683ZM11.6668 8.59013L10.8355 10.6667H12.4968L11.6668 8.59013Z" fill="currentColor"/>
    </svg>
  )
}
