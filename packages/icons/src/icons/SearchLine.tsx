import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SearchLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0208 11.0778L14.876 13.9329L13.9332 14.8757L11.078 12.0206C10.0514 12.8419 8.7495 13.3333 7.3335 13.3333C4.0215 13.3333 1.3335 10.6453 1.3335 7.33325C1.3335 4.02125 4.0215 1.33325 7.3335 1.33325C10.6455 1.33325 13.3335 4.02125 13.3335 7.33325C13.3335 8.74925 12.8422 10.0512 12.0208 11.0778ZM10.6833 10.5831C11.4985 9.74298 12.0002 8.59698 12.0002 7.33325C12.0002 4.75492 9.91183 2.66659 7.3335 2.66659C4.75516 2.66659 2.66683 4.75492 2.66683 7.33325C2.66683 9.91158 4.75516 11.9999 7.3335 11.9999C8.59723 11.9999 9.74323 11.4983 10.5834 10.6831L10.6833 10.5831Z" fill="currentColor"/>
    </svg>
  )
}
