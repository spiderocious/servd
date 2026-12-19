import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00056 12.1735L3.29826 14.8056L4.34848 9.5201L0.39209 5.86136L5.74345 5.22687L8.00056 0.333496L10.2576 5.22687L15.609 5.86136L11.6526 9.5201L12.7028 14.8056L8.00056 12.1735ZM8.00056 10.6455L10.8317 12.2302L10.1994 9.04796L12.5814 6.8451L9.3595 6.46306L8.00056 3.51684L6.64159 6.46306L3.41964 6.8451L5.8017 9.04796L5.16938 12.2302L8.00056 10.6455Z" fill="currentColor"/>
    </svg>
  )
}
