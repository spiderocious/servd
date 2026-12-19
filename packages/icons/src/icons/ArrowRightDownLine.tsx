import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.7265 10.6688L3.98877 4.93109L4.93158 3.98828L10.6693 9.726V4.66883H12.0026V12.0021H4.66932V10.6688H9.7265Z" fill="currentColor"/>
    </svg>
  )
}
