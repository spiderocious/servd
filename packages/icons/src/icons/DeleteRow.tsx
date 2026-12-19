import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeleteRow({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 3.33334C13.7015 3.33334 14 3.63182 14 4.00001V8.00001C14 8.36821 13.7015 8.66668 13.3333 8.66668C13.752 9.22368 14 9.91621 14 10.6667C14 12.5076 12.5076 14 10.6667 14C8.82573 14 7.33333 12.5076 7.33333 10.6667C7.33333 9.91621 7.58133 9.22368 7.99987 8.66654L2.66667 8.66668C2.29848 8.66668 2 8.36821 2 8.00001V4.00001C2 3.63182 2.29848 3.33334 2.66667 3.33334H13.3333ZM8.66667 10V11.3333H12.6667V10H8.66667ZM12.6667 4.66668H3.33333V7.33334H12.6667V4.66668Z" fill="currentColor"/>
    </svg>
  )
}
