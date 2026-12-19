import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WomenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 10.6224C4.88709 10.2965 3 8.2019 3 5.6665C3 2.90508 5.23857 0.666504 8 0.666504C10.7614 0.666504 13 2.90508 13 5.6665C13 8.2019 11.1129 10.2965 8.66667 10.6224V11.9998H12V13.3332H8.66667V15.9998H7.33333V13.3332H4V11.9998H7.33333V10.6224ZM8 9.33317C10.0251 9.33317 11.6667 7.69157 11.6667 5.6665C11.6667 3.64146 10.0251 1.99984 8 1.99984C5.97495 1.99984 4.33333 3.64146 4.33333 5.6665C4.33333 7.69157 5.97495 9.33317 8 9.33317Z" fill="currentColor"/>
    </svg>
  )
}
