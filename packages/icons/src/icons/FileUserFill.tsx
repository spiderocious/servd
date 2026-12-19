import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileUserFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM8 7.66671C8.92047 7.66671 9.66667 6.92051 9.66667 6.00004C9.66667 5.07957 8.92047 4.33337 8 4.33337C7.07953 4.33337 6.33333 5.07957 6.33333 6.00004C6.33333 6.92051 7.07953 7.66671 8 7.66671ZM5.01831 11.3334H10.9817C10.8159 9.83337 9.5442 8.66671 8 8.66671C6.45581 8.66671 5.18413 9.83337 5.01831 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
