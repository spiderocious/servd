import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function IncreaseDecreaseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 2.00183H14.0031C14.3713 2.00183 14.6698 2.3003 14.6698 2.6685V13.3351C14.6698 13.7033 14.3713 14.0018 14.0031 14.0018H2.00309C1.63491 14.0018 1.33643 13.7033 1.33643 13.3351V2.6685C1.33643 2.3003 1.63491 2.00183 2.00309 2.00183ZM2.66976 3.33516V12.6685H13.3364V3.33516H2.66976ZM6.00309 7.33513H7.33644V8.66846H6.00309V10.0018H4.66976V8.66846H3.33643V7.33513H4.66976V6.00183H6.00309V7.33513ZM8.66977 7.33513H12.6698V8.66846H8.66977V7.33513Z" fill="currentColor"/>
    </svg>
  )
}
