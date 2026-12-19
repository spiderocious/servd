import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StopMiniFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 4.66667V11.3333C4 11.7015 4.29848 12 4.66667 12H11.3333C11.7015 12 12 11.7015 12 11.3333V4.66667C12 4.29848 11.7015 4 11.3333 4H4.66667C4.29848 4 4 4.29848 4 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
