import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFoldFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 11.9997V13.333H2.00016V11.9997H14.0002ZM4.66683 2.33325V8.99992L1.3335 5.66629L4.66683 2.33325ZM14.0002 7.33299V8.66632H8.00016V7.33299H14.0002ZM14.0002 2.66629V3.99962H8.00016V2.66629H14.0002Z" fill="currentColor"/>
    </svg>
  )
}
