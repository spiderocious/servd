import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDropUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 7.8856L6.1142 9.77127L5.17139 8.8284L7.99984 6L10.8282 8.8284L9.88544 9.77127L7.99984 7.8856Z" fill="currentColor"/>
    </svg>
  )
}
