import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SlideshowFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 14V15.3333H7.3335V14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4H14.6668V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H8.66683ZM5.3335 6.66667C4.22893 6.66667 3.3335 7.56207 3.3335 8.66667C3.3335 9.77127 4.22893 10.6667 5.3335 10.6667C6.43806 10.6667 7.3335 9.77127 7.3335 8.66667H5.3335V6.66667ZM8.66683 6.66667V8H12.6668V6.66667H8.66683ZM8.66683 9.33333V10.6667H12.6668V9.33333H8.66683ZM1.3335 2H14.6668V3.33333H1.3335V2Z" fill="currentColor"/>
    </svg>
  )
}
