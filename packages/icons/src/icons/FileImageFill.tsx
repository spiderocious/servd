import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileImageFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 4.66671L10.6667 1.33337H2.66227C2.29663 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H13.3377C13.7034 14.6667 14 14.3707 14 14.0055V4.66671ZM7.33333 6.33337C7.33333 6.88564 6.8856 7.33337 6.33333 7.33337C5.78105 7.33337 5.33333 6.88564 5.33333 6.33337C5.33333 5.78109 5.78105 5.33337 6.33333 5.33337C6.8856 5.33337 7.33333 5.78109 7.33333 6.33337ZM11.6667 11.3334H5.33333L9 6.66671L11.6667 11.3334Z" fill="currentColor"/>
    </svg>
  )
}
