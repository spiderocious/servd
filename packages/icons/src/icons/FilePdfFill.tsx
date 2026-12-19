import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePdfFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM8 10.6667C9.47273 10.6667 10.6667 9.47277 10.6667 8.00004C10.6667 6.52728 9.47273 5.33337 8 5.33337H5.33333V10.6667H8ZM6.66667 6.66671H8C8.7364 6.66671 9.33333 7.26364 9.33333 8.00004C9.33333 8.73644 8.7364 9.33337 8 9.33337H6.66667V6.66671Z" fill="currentColor"/>
    </svg>
  )
}
