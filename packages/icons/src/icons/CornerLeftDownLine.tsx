import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerLeftDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66686 3.33359L12.6668 3.3335V4.66683L8.00019 4.6669L8.00013 11.4481L10.6333 8.81498L11.5761 9.75778L7.33346 14.0005L3.09082 9.75778L4.03363 8.81498L6.66679 11.4482L6.66686 3.33359Z" fill="currentColor"/>
    </svg>
  )
}
