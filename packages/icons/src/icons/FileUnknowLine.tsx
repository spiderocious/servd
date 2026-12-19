import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileUnknowLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 10H8.66667V11.3334H7.33333V10ZM8.66667 8.90344V9.33337H7.33333V8.33337C7.33333 7.96517 7.6318 7.66671 8 7.66671C8.55227 7.66671 9 7.21897 9 6.66671C9 6.11442 8.55227 5.66671 8 5.66671C7.51487 5.66671 7.1104 6.01219 7.0192 6.47055L5.71154 6.20901C5.92425 5.1395 6.868 4.33337 8 4.33337C9.28867 4.33337 10.3333 5.37804 10.3333 6.66671C10.3333 7.72371 9.63047 8.61657 8.66667 8.90344ZM10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457Z" fill="currentColor"/>
    </svg>
  )
}
