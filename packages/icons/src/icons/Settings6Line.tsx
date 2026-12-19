import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Settings6Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.6665 1.64917L15.3332 8.00002L11.6665 14.3509H4.33317L0.666504 8.00002L4.33317 1.64917H11.6665ZM10.8967 2.9825H5.10297L2.2061 8.00002L5.10297 13.0176H10.8967L13.7936 8.00002L10.8967 2.9825ZM5.75582 5.44661L6.9105 4.77994L10.2438 10.5534L9.08917 11.2201L5.75582 5.44661Z" fill="currentColor"/>
    </svg>
  )
}
