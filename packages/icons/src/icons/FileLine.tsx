import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 1.33549V1.33337H13.3319C13.7009 1.33337 14 1.63691 14 1.99457V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3668 2 13.9955V5.33337L6 1.33549ZM3.88612 5.33337H6V3.22061L3.88612 5.33337ZM7.33333 2.66671V6.00004C7.33333 6.36823 7.03487 6.66671 6.66667 6.66671H3.33333V13.3334H12.6667V2.66671H7.33333Z" fill="currentColor"/>
    </svg>
  )
}
