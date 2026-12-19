import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StockLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33675 3.33521H7.33676V9.3352H5.33675V11.3352H4.00342V9.3352H2.00342V3.33521H4.00342V1.33521H5.33675V3.33521ZM3.33675 4.66854V8.00187H6.00342V4.66854H3.33675ZM12.0034 6.66853H14.0034V12.6685H12.0034V14.6685H10.6701V12.6685H8.6701V6.66853H10.6701V4.66854H12.0034V6.66853ZM10.0034 8.00187V11.3352H12.6701V8.00187H10.0034Z" fill="currentColor"/>
    </svg>
  )
}
