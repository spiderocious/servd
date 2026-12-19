import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Group3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.66683 4.66667C1.66683 6.13943 2.86074 7.33333 4.3335 7.33333C5.80626 7.33333 7.00016 6.13943 7.00016 4.66667C7.00016 3.19391 5.80626 2 4.3335 2C2.86074 2 1.66683 3.19391 1.66683 4.66667ZM1.3335 14V11C1.3335 9.34313 2.67664 8 4.3335 8C5.99035 8 7.3335 9.34313 7.3335 11V14H1.3335ZM11.6668 7.33333C10.1941 7.33333 9.00016 6.13943 9.00016 4.66667C9.00016 3.19391 10.1941 2 11.6668 2C13.1396 2 14.3335 3.19391 14.3335 4.66667C14.3335 6.13943 13.1396 7.33333 11.6668 7.33333ZM8.66683 14V11C8.66683 9.34313 10.01 8 11.6668 8C13.3237 8 14.6668 9.34313 14.6668 11V14H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
