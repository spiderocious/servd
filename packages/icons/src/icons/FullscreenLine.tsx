import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FullscreenLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 2V3.33333H2.66683V6H1.3335V2H5.3335ZM1.3335 14V10H2.66683V12.6667H5.3335V14H1.3335ZM14.6668 14H10.6668V12.6667H13.3335V10H14.6668V14ZM14.6668 6H13.3335V3.33333H10.6668V2H14.6668V6Z" fill="currentColor"/>
    </svg>
  )
}
