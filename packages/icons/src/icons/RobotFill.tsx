import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RobotFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 2.70312C11.6667 3.03475 14 5.57814 14 8.6665V14.6665H2V8.6665C2 5.57814 4.33337 3.03475 7.33333 2.70312V0.666504H8.66667V2.70312ZM8 11.9998C9.84093 11.9998 11.3333 10.5074 11.3333 8.6665C11.3333 6.82557 9.84093 5.33317 8 5.33317C6.15905 5.33317 4.66667 6.82557 4.66667 8.6665C4.66667 10.5074 6.15905 11.9998 8 11.9998ZM8 10.6665C6.8954 10.6665 6 9.7711 6 8.6665C6 7.5619 6.8954 6.6665 8 6.6665C9.1046 6.6665 10 7.5619 10 8.6665C10 9.7711 9.1046 10.6665 8 10.6665ZM8 9.33317C8.3682 9.33317 8.66667 9.0347 8.66667 8.6665C8.66667 8.2983 8.3682 7.99984 8 7.99984C7.6318 7.99984 7.33333 8.2983 7.33333 8.6665C7.33333 9.0347 7.6318 9.33317 8 9.33317Z" fill="currentColor"/>
    </svg>
  )
}
