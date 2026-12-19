import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileMusicFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM7.33333 8.03337C7.2256 8.01151 7.11413 8.00004 7 8.00004C6.07953 8.00004 5.33333 8.74624 5.33333 9.66671C5.33333 10.5872 6.07953 11.3334 7 11.3334C7.92047 11.3334 8.66667 10.5872 8.66667 9.66671V6.66671H10.6667V5.33337H7.33333V8.03337Z" fill="currentColor"/>
    </svg>
  )
}
