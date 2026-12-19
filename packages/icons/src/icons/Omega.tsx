import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Omega({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 13.3333V11.8955C10.5754 11.1008 11.6667 9.3118 11.6667 7.25627C11.6667 5.20713 10.3333 3.23677 8 3.23677C5.66667 3.23677 4.33333 5.20713 4.33333 7.25627C4.33333 9.3118 5.42458 11.1008 6.66667 11.8955V13.3333H2V12H5.17313C3.77757 11.0036 2.66667 9.32593 2.66667 7.25627C2.66667 4.16435 5 2 8 2C11 2 13.3333 4.16435 13.3333 7.25627C13.3333 9.32593 12.2224 11.0036 10.8269 12H14V13.3333H9.33333Z" fill="currentColor"/>
    </svg>
  )
}
