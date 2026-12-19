import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileGifFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667ZM8.66667 6.66671H8V10H8.66667V6.66671ZM7.33333 6.66671H6C5.26362 6.66671 4.66667 7.26364 4.66667 8.00004V8.66671C4.66667 9.40311 5.26362 10 6 10H6.66667C7.03487 10 7.33333 9.70157 7.33333 9.33337V8.00004H6V8.66671H6.66667V9.33337H6C5.63181 9.33337 5.33333 9.03491 5.33333 8.66671V8.00004C5.33333 7.63184 5.63181 7.33337 6 7.33337H7.33333V6.66671ZM11.3333 6.66671H9.33333V10H10V8.66671H11.3333V8.00004H10V7.33337H11.3333V6.66671Z" fill="currentColor"/>
    </svg>
  )
}
