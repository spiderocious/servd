import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDropDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 10.0002L5.17139 7.17184L6.1142 6.229L7.99984 8.11464L9.88544 6.229L10.8282 7.17184L7.99984 10.0002Z" fill="currentColor"/>
    </svg>
  )
}
