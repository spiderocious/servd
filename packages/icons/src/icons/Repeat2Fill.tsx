import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Repeat2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 13.3333V14.6216C5.3335 14.8057 5.18426 14.9549 5.00016 14.9549C4.92218 14.9549 4.84668 14.9276 4.78677 14.8777L2.04078 12.5893C1.89936 12.4715 1.88025 12.2613 1.9981 12.1199C2.06144 12.0439 2.15526 11.9999 2.25418 11.9999H12.0002C12.7366 11.9999 13.3335 11.403 13.3335 10.6666V5.33325H14.6668V10.6666C14.6668 12.1393 13.4729 13.3333 12.0002 13.3333H5.3335ZM10.6668 2.66659V1.37826C10.6668 1.19416 10.8161 1.04492 11.0002 1.04492C11.0782 1.04492 11.1536 1.07226 11.2136 1.12218L13.9596 3.4105C14.101 3.52836 14.1201 3.73855 14.0022 3.87997C13.9389 3.95597 13.8451 3.99991 13.7462 3.99991L4.00016 3.99992C3.26378 3.99992 2.66683 4.59687 2.66683 5.33325V10.6666H1.3335V5.33325C1.3335 3.86049 2.5274 2.66659 4.00016 2.66659H10.6668Z" fill="currentColor"/>
    </svg>
  )
}
