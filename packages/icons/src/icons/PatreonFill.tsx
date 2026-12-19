import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PatreonFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0007 11.3333C7.2392 11.3333 5.00065 9.09465 5.00065 6.33325C5.00065 3.57183 7.2392 1.33325 10.0007 1.33325C12.7621 1.33325 15.0007 3.57183 15.0007 6.33325C15.0007 9.09465 12.7621 11.3333 10.0007 11.3333ZM1.33398 1.33325H4.00065V14.6666H1.33398V1.33325Z" fill="currentColor"/>
    </svg>
  )
}
