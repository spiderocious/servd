import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TwitchLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.86716 2H14.0005V9.8L10.8672 12.9333H8.26717L6.60049 14.5333H4.66715V12.9333H2.00049V4.13333L2.86716 2ZM3.33382 11.6H6.00049V13.2H6.06407L7.73077 11.6H10.3148L12.6672 9.24773V3.33333H3.33382V11.6ZM10.0005 5.33333H11.3338V8.46667H10.0005V5.33333ZM10.0005 5.33333H11.3338V8.46667H10.0005V5.33333ZM6.66717 5.33333H8.0005V8.46667H6.66717V5.33333Z" fill="currentColor"/>
    </svg>
  )
}
