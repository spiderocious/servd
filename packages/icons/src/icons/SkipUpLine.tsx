import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipUpLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99989 9.27597L11.1952 12.4712L12.138 11.5284L7.99989 7.39037L3.86182 11.5284L4.80463 12.4712L7.99989 9.27597ZM3.99989 4.6665H11.9999V5.99984H3.99989V4.6665Z" fill="currentColor"/>
    </svg>
  )
}
