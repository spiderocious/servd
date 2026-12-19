import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HammerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3332 5.33325V1.33325H13.3332C13.7014 1.33325 13.9998 1.63173 13.9998 1.99992V4.66659C13.9998 5.03477 13.7014 5.33325 13.3332 5.33325H11.3332ZM9.99984 14.6666C9.99984 15.0348 9.70137 15.3333 9.33317 15.3333H6.6665C6.29832 15.3333 5.99984 15.0348 5.99984 14.6666V5.33325H1.6665V4.0495C1.6665 3.81239 1.79244 3.59312 1.99726 3.47365L5.6665 1.33325H9.99984V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
