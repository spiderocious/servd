import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Brush3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 13.3311V9.99772H6.66683V13.3311H12.6668V8.66439H3.3335V13.3311H5.3335ZM2.66683 7.33105H13.3335V5.33105H9.3335V2.66439H6.66683V5.33105H2.66683V7.33105ZM2.00016 13.9977V8.66439H1.3335V4.66439C1.3335 4.2962 1.63198 3.99772 2.00016 3.99772H5.3335V1.99772C5.3335 1.62953 5.63198 1.33105 6.00016 1.33105H10.0002C10.3684 1.33105 10.6668 1.62953 10.6668 1.99772V3.99772H14.0002C14.3684 3.99772 14.6668 4.2962 14.6668 4.66439V8.66439H14.0002V13.9977C14.0002 14.3659 13.7017 14.6644 13.3335 14.6644H2.66683C2.29864 14.6644 2.00016 14.3659 2.00016 13.9977Z" fill="currentColor"/>
    </svg>
  )
}
