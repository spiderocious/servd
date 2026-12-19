import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EditFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.82843 11.9979H2V9.16942L9.62333 1.54609C9.88373 1.28574 10.3058 1.28574 10.5661 1.54609L12.4518 3.43171C12.7121 3.69206 12.7121 4.11417 12.4518 4.37452L4.82843 11.9979ZM2 13.3312H14V14.6646H2V13.3312Z" fill="currentColor"/>
    </svg>
  )
}
