import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SquareRoot({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.2548 2.66667H14.6668V4.00001H11.0788L6.00016 14.1574L3.58814 9.33334H1.3335V8.00001H4.41218L6.00016 11.1759L10.2548 2.66667Z" fill="currentColor"/>
    </svg>
  )
}
