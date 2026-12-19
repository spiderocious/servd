import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.11413 7.33302L5.00951 4.22846L5.95232 3.28564L10.6664 7.99969L5.95232 12.7138L5.00951 11.771L8.11407 8.66636L1.99953 8.66642L1.99951 7.33309L8.11413 7.33302ZM11.9995 12.6663V3.33299H13.3329V12.6663H11.9995Z" fill="currentColor"/>
    </svg>
  )
}
