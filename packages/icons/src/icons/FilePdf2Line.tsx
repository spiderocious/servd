import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePdf2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33333 2.66671H10V5.33337H12.6667V13.3334H3.33333V2.66671ZM2.66567 1.33337C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H13.3377C13.7034 14.6667 14 14.366 14 13.995L13.9998 4.66671L10.6667 1.33337H2.66567ZM6.99993 5.00004C6.99993 6.0517 6.69613 7.29157 6.18329 8.43564C5.66858 9.58384 4.97429 10.5668 4.25016 11.1461L5.03643 12.2214C6.98807 10.9203 9.14887 10.0281 11.239 10.3267L11.5441 9.03424C9.76233 8.44031 8.33327 6.66 8.33327 5.00004H6.99993ZM7.39993 8.98111C7.5782 8.58351 7.73613 8.17091 7.86913 7.75237C8.18353 8.23544 8.5702 8.67884 9.00673 9.06357C8.3522 9.18077 7.711 9.37311 7.09013 9.61844C7.19993 9.40957 7.3034 9.19657 7.39993 8.98111Z" fill="currentColor"/>
    </svg>
  )
}
