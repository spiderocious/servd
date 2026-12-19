import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPin3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 13.2967C4.33337 12.965 2 10.4217 2 7.33325C2 4.01955 4.68629 1.33325 8 1.33325C11.3137 1.33325 14 4.01955 14 7.33325C14 10.4217 11.6667 12.965 8.66667 13.2967V15.9999H7.33333V13.2967ZM8 11.9999C10.5773 11.9999 12.6667 9.91059 12.6667 7.33325C12.6667 4.75593 10.5773 2.66659 8 2.66659C5.42267 2.66659 3.33333 4.75593 3.33333 7.33325C3.33333 9.91059 5.42267 11.9999 8 11.9999Z" fill="currentColor"/>
    </svg>
  )
}
