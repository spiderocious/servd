import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.667 8.66684L14.6671 7.33357H5.60964V3.72412L1.3335 8.00024L5.60964 12.2764V8.66691L14.667 8.66684Z" fill="currentColor"/>
    </svg>
  )
}
