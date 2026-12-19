import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandRightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33314 3.3335L14 8.00018L9.33314 12.6668V8.66698H5.33314L5.33312 7.33364H9.33314V3.3335ZM2.6665 12.6668V3.3335H3.99984V12.6668H2.6665Z" fill="currentColor"/>
    </svg>
  )
}
