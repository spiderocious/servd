import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpamFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6665 1.6665L15.3332 7.99984L11.6665 14.3332H4.33317L0.666504 7.99984L4.33317 1.6665H11.6665ZM7.33317 9.99984V11.3332H8.6665V9.99984H7.33317ZM7.33317 4.6665V8.6665H8.6665V4.6665H7.33317Z" fill="currentColor"/>
    </svg>
  )
}
