import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CropLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0002 11.3333V12.6666H4.00016C3.63198 12.6666 3.3335 12.3681 3.3335 11.9999V4.66658H1.3335V3.33325H3.3335V1.33325H4.66683V11.3333H10.0002ZM11.3335 14.6666V4.66658H6.00016V3.33325H12.0002C12.3684 3.33325 12.6668 3.63173 12.6668 3.99992V11.3333H14.6668V12.6666H12.6668V14.6666H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
