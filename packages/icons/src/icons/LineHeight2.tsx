import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LineHeight2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.00009L1.33355 3.33342L2.66686 3.33337V12.6667L1.3335 12.6667L1.33355 14.0001L5.33352 14V12.6667H4.00019V3.33337L5.3335 3.33342L5.33355 2.00009H1.3335ZM6.80016 12H8.23623L9.03623 10H12.2974L13.0974 12H14.5335L11.3335 4.00001H10.0002L6.80016 12ZM10.6668 5.92346L11.7641 8.66668H9.56956L10.6668 5.92346Z" fill="currentColor"/>
    </svg>
  )
}
