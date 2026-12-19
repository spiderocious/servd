import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileChart2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM8 5.33337C6.52724 5.33337 5.33333 6.52728 5.33333 8.00004C5.33333 9.47277 6.52724 10.6667 8 10.6667C9.47273 10.6667 10.6667 9.47277 10.6667 8.00004H8V5.33337Z" fill="currentColor"/>
    </svg>
  )
}
