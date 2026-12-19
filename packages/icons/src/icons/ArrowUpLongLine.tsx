import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66657 14.667L7.3333 14.6671V3.8858L4.70013 6.51894L3.75732 5.57614L7.99997 1.3335L12.2426 5.57614L11.2998 6.51894L8.66664 3.88576L8.66657 14.667Z" fill="currentColor"/>
    </svg>
  )
}
