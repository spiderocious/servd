import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeleteBin4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 4.66683V14.0002C13.3335 14.3684 13.035 14.6668 12.6668 14.6668H3.3335C2.96531 14.6668 2.66683 14.3684 2.66683 14.0002V4.66683H1.3335V3.3335H14.6668V4.66683H13.3335ZM4.00016 4.66683V13.3335H12.0002V4.66683H4.00016ZM4.66683 1.3335H11.3335V2.66683H4.66683V1.3335ZM7.3335 6.66683H8.66683V11.3335H7.3335V6.66683Z" fill="currentColor"/>
    </svg>
  )
}
