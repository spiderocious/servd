import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PackageBoxCheckLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 1.88885V4.95552" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8.00003 14.1555H1.8667V4.25514L4.01337 1.88885H11.9867L14.1334 4.25514V14.1555H8.00003Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M4.93359 9.53335L7.38693 11.3734L10.7603 7.08002" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M1.8667 4.93335H14.1334" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
