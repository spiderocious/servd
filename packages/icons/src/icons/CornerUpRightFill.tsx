import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpRightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33309 6.66668L3.33301 12.6666H4.66634L4.66641 8.00001L9.72377 7.99994V11.6094L13.9999 7.33328L9.72377 3.05713V6.66661L3.33309 6.66668Z" fill="currentColor"/>
    </svg>
  )
}
