import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpLeftDoubleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 12.6666L13.3334 6.66668H9.60943V3.05713L5.33326 7.33328L9.60943 11.6094V8.00001H12.0001L12.0002 12.6666H13.3335ZM6.77576 4.03336L5.83297 3.09055L1.59033 7.33321L5.83297 11.5758L6.77576 10.633L3.47595 7.33321L6.77576 4.03336Z" fill="currentColor"/>
    </svg>
  )
}
