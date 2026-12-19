import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EqualFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 11.3334H2.6665V9.33341H13.3332V11.3334ZM13.3332 6.66675H2.6665V4.66675H13.3332V6.66675Z" fill="currentColor"/>
    </svg>
  )
}
