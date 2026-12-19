import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InfoI({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 4C8.55227 4 9 3.55229 9 3C9 2.44771 8.55227 2 8 2C7.44773 2 7 2.44771 7 3C7 3.55229 7.44773 4 8 4ZM6 6.66667H7.33333V12H6V13.3333H10V12H8.66667V5.33333H6V6.66667Z" fill="currentColor"/>
    </svg>
  )
}
