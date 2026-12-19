import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.4477 7.33349L8.34314 4.22894L9.28594 3.28613L14 8.00016L9.28594 12.7142L8.34314 11.7714L11.4477 8.66683L5.33314 8.66696L5.33312 7.33363L11.4477 7.33349ZM2.6665 12.6668V3.33347H3.99984V12.6668H2.6665Z" fill="currentColor"/>
    </svg>
  )
}
