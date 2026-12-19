import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FriendicaFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0002 2.00004V5.00004H6.00016V7.66671H10.0002V11H6.00016V14H12.0002C13.1048 14 14.0002 13.1046 14.0002 12V4.00004C14.0002 2.89547 13.1048 2.00004 12.0002 2.00004H10.0002ZM1.3335 4.00004C1.3335 2.52728 2.5274 1.33337 4.00016 1.33337H12.0002C13.4729 1.33337 14.6668 2.52728 14.6668 4.00004V12C14.6668 13.4728 13.4729 14.6667 12.0002 14.6667H4.00016C2.5274 14.6667 1.3335 13.4728 1.3335 12V4.00004Z" fill="currentColor"/>
    </svg>
  )
}
