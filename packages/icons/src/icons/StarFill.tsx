import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00056 12.1735L3.29826 14.8056L4.34848 9.5201L0.39209 5.86136L5.74345 5.22687L8.00056 0.333496L10.2576 5.22687L15.609 5.86136L11.6526 9.5201L12.7028 14.8056L8.00056 12.1735Z" fill="currentColor"/>
    </svg>
  )
}
