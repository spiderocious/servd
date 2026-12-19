import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LinkedinFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.62715 3.33333C4.6269 3.8762 4.29755 4.36472 3.79439 4.56853C3.29123 4.77234 2.71474 4.65074 2.33676 4.26107C1.95878 3.8714 1.8548 3.29147 2.07383 2.79475C2.29287 2.29803 2.79119 1.98371 3.33382 1.99999C4.05453 2.02163 4.62748 2.61229 4.62715 3.33333ZM4.66715 5.65333H2.00048V14H4.66715V5.65333ZM8.8805 5.65333H6.22715V14H8.85383V9.61997C8.85383 7.17997 12.0338 6.95331 12.0338 9.61997V14H14.6672V8.71331C14.6672 4.59999 9.9605 4.75333 8.85383 6.77331L8.8805 5.65333Z" fill="currentColor"/>
    </svg>
  )
}
