import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignItemVerticalCenterLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 12.0001V4.00008H4.00016V12.0001H6.00016ZM3.3335 13.3334C2.96531 13.3334 2.66683 13.0349 2.66683 12.6667V8.66675H1.3335V7.33342H2.66683V3.33341C2.66683 2.96522 2.9653 2.66675 3.3335 2.66675H6.66683C7.03503 2.66675 7.3335 2.96522 7.3335 3.33341V7.33342H8.66683V4.66675C8.66683 4.29855 8.9653 4.00008 9.3335 4.00008H12.6668C13.035 4.00008 13.3335 4.29856 13.3335 4.66675V7.33342H14.6668V8.66675H13.3335V11.3334C13.3335 11.7016 13.035 12.0001 12.6668 12.0001H9.3335C8.9653 12.0001 8.66683 11.7016 8.66683 11.3334V8.66675H7.3335V12.6667C7.3335 13.0349 7.03503 13.3334 6.66683 13.3334H3.3335ZM10.0002 10.6667H12.0002V5.33341H10.0002V10.6667Z" fill="currentColor"/>
    </svg>
  )
}
