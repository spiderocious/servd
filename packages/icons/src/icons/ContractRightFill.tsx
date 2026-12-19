import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractRightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 3.33301L10.6669 7.99983L6 12.6664V8.66637L2.00001 8.66657L2 7.33323L6 7.33303V3.33301ZM12 12.6664L12.0001 3.33312H13.3334L13.3333 12.6664H12Z" fill="currentColor"/>
    </svg>
  )
}
