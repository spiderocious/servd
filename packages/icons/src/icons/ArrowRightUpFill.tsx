import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightUpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.70037 8.24067L4.92913 12.0119L3.98633 11.0691L7.75757 7.29787L4.45773 3.99805H12.0002V11.5405L8.70037 8.24067Z" fill="currentColor"/>
    </svg>
  )
}
