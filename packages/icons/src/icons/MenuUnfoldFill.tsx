import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfoldFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 11.9997V13.333H2V11.9997H14ZM11.3333 2.33325L14.6667 5.66629L11.3333 8.99992V2.33325ZM8 7.33299V8.66632H2V7.33299H8ZM8 2.66629V3.99962H2V2.66629H8Z" fill="currentColor"/>
    </svg>
  )
}
