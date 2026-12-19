import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileMarkedFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 1.99457V14.0055C14 14.3632 13.7035 14.6667 13.3377 14.6667H2.66227C2.29663 14.6667 2 14.3707 2 14.0055V1.99457C2 1.63691 2.29651 1.33337 2.66227 1.33337H13.3377C13.7034 1.33337 14 1.62941 14 1.99457ZM4.66667 2.66671V8.66671L7 7.33337L9.33333 8.66671V2.66671H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
