import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeleteBinFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 4.00016H14.6668V5.3335H13.3335V14.0002C13.3335 14.3684 13.035 14.6668 12.6668 14.6668H3.3335C2.96531 14.6668 2.66683 14.3684 2.66683 14.0002V5.3335H1.3335V4.00016H4.66683V2.00016C4.66683 1.63198 4.96531 1.3335 5.3335 1.3335H10.6668C11.035 1.3335 11.3335 1.63198 11.3335 2.00016V4.00016ZM6.00016 7.3335V11.3335H7.3335V7.3335H6.00016ZM8.66683 7.3335V11.3335H10.0002V7.3335H8.66683ZM6.00016 2.66683V4.00016H10.0002V2.66683H6.00016Z" fill="currentColor"/>
    </svg>
  )
}
