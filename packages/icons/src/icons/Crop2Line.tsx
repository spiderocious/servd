import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Crop2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.60964 11.3333H10.0002V12.6666H4.00016C3.63198 12.6666 3.3335 12.3681 3.3335 11.9999V4.66658H1.3335V3.33325H3.3335V1.33325H4.66683V10.3905L10.3907 4.66658H6.00016V3.33325H11.724L13.4282 1.62902L14.371 2.57183L12.6668 4.27606V11.3333H14.6668V12.6666H12.6668V14.6666H11.3335V5.60939L5.60964 11.3333Z" fill="currentColor"/>
    </svg>
  )
}
