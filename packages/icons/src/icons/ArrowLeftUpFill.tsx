import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftUpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.24069 7.29787L12.0119 11.0691L11.0691 12.0119L7.29789 8.24067L3.99805 11.5405V3.99805H11.5405L8.24069 7.29787Z" fill="currentColor"/>
    </svg>
  )
}
