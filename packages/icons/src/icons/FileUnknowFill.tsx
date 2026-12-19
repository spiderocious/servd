import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileUnknowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM7.33333 10V11.3334H8.66667V10H7.33333ZM8.66667 8.90344C9.63047 8.61657 10.3333 7.72371 10.3333 6.66671C10.3333 5.37804 9.28867 4.33337 8 4.33337C6.868 4.33337 5.92425 5.1395 5.71154 6.20901L7.0192 6.47055C7.1104 6.01219 7.51487 5.66671 8 5.66671C8.55227 5.66671 9 6.11442 9 6.66671C9 7.21897 8.55227 7.66671 8 7.66671C7.6318 7.66671 7.33333 7.96517 7.33333 8.33337V9.33337H8.66667V8.90344Z" fill="currentColor"/>
    </svg>
  )
}
