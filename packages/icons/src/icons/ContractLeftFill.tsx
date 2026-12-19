import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContractLeftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.99986 3.33301V7.33303L13.9999 7.33323V8.66657L9.99986 8.66637V12.6664L5.33303 7.99983L9.99986 3.33301ZM2.6665 12.6664V3.33312H3.99984V12.6664H2.6665Z" fill="currentColor"/>
    </svg>
  )
}
