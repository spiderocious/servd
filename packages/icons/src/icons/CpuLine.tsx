import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CpuLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 12H12.0002V4.00004H4.00016V12ZM9.3335 13.3334H6.66683V14.6667H5.3335V13.3334H3.3335C2.96531 13.3334 2.66683 13.0349 2.66683 12.6667V10.6667H1.3335V9.33337H2.66683V6.66671H1.3335V5.33337H2.66683V3.33337C2.66683 2.96519 2.96531 2.66671 3.3335 2.66671H5.3335V1.33337H6.66683V2.66671H9.3335V1.33337H10.6668V2.66671H12.6668C13.035 2.66671 13.3335 2.96519 13.3335 3.33337V5.33337H14.6668V6.66671H13.3335V9.33337H14.6668V10.6667H13.3335V12.6667C13.3335 13.0349 13.035 13.3334 12.6668 13.3334H10.6668V14.6667H9.3335V13.3334ZM5.3335 5.33337H10.6668V10.6667H5.3335V5.33337Z" fill="currentColor"/>
    </svg>
  )
}
