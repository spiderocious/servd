import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeleteBin6Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 2.66683V1.3335H11.3335V2.66683H14.6668V4.00016H13.3335V14.0002C13.3335 14.3684 13.035 14.6668 12.6668 14.6668H3.3335C2.96531 14.6668 2.66683 14.3684 2.66683 14.0002V4.00016H1.3335V2.66683H4.66683ZM4.00016 4.00016V13.3335H12.0002V4.00016H4.00016ZM6.00016 6.00016H7.3335V11.3335H6.00016V6.00016ZM8.66683 6.00016H10.0002V11.3335H8.66683V6.00016Z" fill="currentColor"/>
    </svg>
  )
}
