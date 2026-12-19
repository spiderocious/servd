import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SearchEyeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0208 11.0778L14.876 13.9329L13.9332 14.8757L11.078 12.0206C10.0514 12.8419 8.7495 13.3333 7.3335 13.3333C4.0215 13.3333 1.3335 10.6453 1.3335 7.33325C1.3335 4.02125 4.0215 1.33325 7.3335 1.33325C10.6455 1.33325 13.3335 4.02125 13.3335 7.33325C13.3335 8.74925 12.8422 10.0512 12.0208 11.0778ZM8.11876 4.78408C7.8705 4.7077 7.60683 4.66658 7.3335 4.66658C5.86074 4.66658 4.66683 5.86049 4.66683 7.33325C4.66683 8.80598 5.86074 9.99992 7.3335 9.99992C8.80623 9.99992 10.0002 8.80598 10.0002 7.33325C10.0002 7.05992 9.95903 6.79625 9.8827 6.548C9.67363 7.01098 9.20783 7.33325 8.66683 7.33325C7.93043 7.33325 7.3335 6.73632 7.3335 5.99992C7.3335 5.45889 7.65576 4.99313 8.11876 4.78408Z" fill="currentColor"/>
    </svg>
  )
}
