import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number4({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6666 1L10.6665 10.6667H12.6666V12H10.6665L10.6666 14.6667H9.33324L9.33317 12H2.6665V11.2653L9.33324 1H10.6666ZM9.33317 10.6667V3.44733L4.64517 10.6667H9.33317Z" fill="currentColor"/>
    </svg>
  )
}
