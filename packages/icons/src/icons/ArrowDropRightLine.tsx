import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDropRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.11463 8.00033L6.229 6.11469L7.17183 5.17188L10.0002 8.00033L7.17183 10.8287L6.229 9.88593L8.11463 8.00033Z" fill="currentColor"/>
    </svg>
  )
}
