import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EnglishInput({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 6.66666H10.6668L10.6672 7.17159C11.1438 6.85266 11.7169 6.66666 12.3335 6.66666C13.9904 6.66666 15.3335 8.00979 15.3335 9.66666V13.3333H14.0002V9.66666C14.0002 8.71332 13.2172 7.99999 12.3335 7.99999C11.4498 7.99999 10.6668 8.71332 10.6668 9.66666V13.3333H9.3335V6.66666ZM8.00016 2.66666V3.99999H2.66683V7.33332H8.00016V8.66666H2.66683V12H8.00016V13.3333H1.3335V2.66666H8.00016Z" fill="currentColor"/>
    </svg>
  )
}
