import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemVerticalCenterFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12.6667C2.66683 13.0349 2.96531 13.3334 3.3335 13.3334H6.66683C7.03503 13.3334 7.3335 13.0349 7.3335 12.6667V8.66675H8.66683V11.3334C8.66683 11.7016 8.9653 12.0001 9.3335 12.0001H12.6668C13.035 12.0001 13.3335 11.7016 13.3335 11.3334V8.66675H14.6668V7.33342H13.3335V4.66675C13.3335 4.29856 13.035 4.00008 12.6668 4.00008H9.3335C8.9653 4.00008 8.66683 4.29856 8.66683 4.66675V7.33342H7.3335V3.33341C7.3335 2.96522 7.03503 2.66675 6.66683 2.66675H3.3335C2.9653 2.66675 2.66683 2.96523 2.66683 3.33341V7.33342H1.3335V8.66675H2.66683V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
