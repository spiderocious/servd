import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePdf2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66567 1.33337C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H13.3377C13.7034 14.6667 14 14.366 14 13.995L13.9998 4.66671L10.6667 1.33337H2.66567ZM7 5.00004H8.33333C8.33333 6.66 9.7624 8.44031 11.5441 9.03424L11.2391 10.3267C9.14893 10.0281 6.98807 10.9203 5.03647 12.2214L4.2502 11.1461C4.97433 10.5668 5.66862 9.58384 6.18333 8.43564C6.6962 7.29157 7 6.0517 7 5.00004ZM7.4 8.98111C7.5782 8.58351 7.7362 8.17091 7.86913 7.75237C8.1836 8.23544 8.5702 8.67884 9.0068 9.06357C8.35227 9.18077 7.71107 9.37311 7.0902 9.61844C7.2 9.40957 7.3034 9.19657 7.4 8.98111Z" fill="currentColor"/>
    </svg>
  )
}
