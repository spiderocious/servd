import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.71404 3.28613L7.65684 4.22894L4.55227 7.33349L10.6668 7.33363V8.66696L4.5523 8.66683L7.65684 11.7714L6.71404 12.7142L2 8.00016L6.71404 3.28613ZM12.0001 12.6668V3.33347H13.3334V12.6668H12.0001Z" fill="currentColor"/>
    </svg>
  )
}
