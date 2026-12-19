import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileZipFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 1.33337V2.66671H8V1.33337H13.3377C13.7034 1.33337 14 1.62941 14 1.99457V14.0055C14 14.3632 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29651 1.33337 2.66227 1.33337H6.66667ZM8 2.66671V4.00004H9.33333V2.66671H8ZM6.66667 4.00004V5.33337H8V4.00004H6.66667ZM8 5.33337V6.66671H9.33333V5.33337H8ZM6.66667 6.66671V8.00004H8V6.66671H6.66667ZM8 8.00004V9.33337H6.66667V11.3334H9.33333V8.00004H8Z" fill="currentColor"/>
    </svg>
  )
}
