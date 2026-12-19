import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LinkedinLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00067 6.36674C8.61207 5.74222 9.40807 5.33337 10.334 5.33337C12.359 5.33337 14.0007 6.97497 14.0007 9.00004V14H12.6673V9.00004C12.6673 7.71137 11.6227 6.66671 10.334 6.66671C9.04533 6.66671 8.00067 7.71137 8.00067 9.00004V14H6.66733V5.66671H8.00067V6.36674ZM3.33398 4.33337C2.7817 4.33337 2.33398 3.88566 2.33398 3.33337C2.33398 2.78109 2.7817 2.33337 3.33398 2.33337C3.88626 2.33337 4.33398 2.78109 4.33398 3.33337C4.33398 3.88566 3.88626 4.33337 3.33398 4.33337ZM2.66732 5.66671H4.00065V14H2.66732V5.66671Z" fill="currentColor"/>
    </svg>
  )
}
