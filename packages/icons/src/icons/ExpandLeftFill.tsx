import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandLeftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 3.3335V7.33351L10.6668 7.33371V8.66704L6.66667 8.66684V12.6668L2 8.00031L6.66667 3.3335ZM12.0001 12.667V3.33362H13.3334V12.667H12.0001Z" fill="currentColor"/>
    </svg>
  )
}
