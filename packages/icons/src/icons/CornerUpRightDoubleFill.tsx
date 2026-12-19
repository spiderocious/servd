import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpRightDoubleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 12.6666L2.6666 6.66668H6.39063V3.05713L10.6668 7.33328L6.39063 11.6094V8.00001H3.99991L3.99984 12.6666H2.6665ZM9.22424 4.03336L10.167 3.09055L14.4097 7.33321L10.167 11.5758L9.22424 10.633L12.5241 7.33321L9.22424 4.03336Z" fill="currentColor"/>
    </svg>
  )
}
