import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VuejsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.21134 2L8.00083 12L13.7903 2H15.3342L8.00083 14.6667L0.66748 2H2.21134ZM5.10607 2L8.00083 7L10.8956 2H12.4394L8.00083 9.66667L3.56221 2H5.10607Z" fill="currentColor"/>
    </svg>
  )
}
