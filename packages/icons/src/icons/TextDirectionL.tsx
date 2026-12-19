import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TextDirectionL({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 3.33333V10H6.00016V7.33333C4.5274 7.33333 3.3335 6.13943 3.3335 4.66667C3.3335 3.19391 4.5274 2 6.00016 2H11.3335V3.33333H10.0002V10H8.66683V3.33333H7.3335ZM6.00016 3.33333C5.26378 3.33333 4.66683 3.93029 4.66683 4.66667C4.66683 5.40305 5.26378 6 6.00016 6V3.33333ZM11.3335 11.3333V9.66667L14.0002 12L11.3335 14.3333V12.6667H3.3335V11.3333H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
