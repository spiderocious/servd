import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StackedView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 1.33333C2.29848 1.33333 2 1.63181 2 1.99999V9.33333C2 9.70153 2.29848 9.99999 2.66667 9.99999H13.3333C13.7015 9.99999 14 9.70153 14 9.33333V1.99999C14 1.63181 13.7015 1.33333 13.3333 1.33333H2.66667ZM3.33333 8.66666V2.66666H12.6667V8.66666H3.33333ZM2.66667 11.3333C2.29848 11.3333 2 11.6318 2 12V14.6667H3.33333V12.6667H12.6667V14.6667H14V12C14 11.6318 13.7015 11.3333 13.3333 11.3333H2.66667Z" fill="currentColor"/>
    </svg>
  )
}
