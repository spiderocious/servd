import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightUpLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.75725 13.1857L2.81445 12.243L10.438 4.61947H6.71413V3.28613H12.7141V9.28615H11.3808V5.56225L3.75725 13.1857Z" fill="currentColor"/>
    </svg>
  )
}
