import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function OctagonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6242 1.66724L14.3342 5.37722V10.6239L10.6242 14.3339H5.37746L1.66748 10.6239V5.37722L5.37746 1.66724H10.6242Z" fill="currentColor"/>
    </svg>
  )
}
