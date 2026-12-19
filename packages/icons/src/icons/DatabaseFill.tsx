import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DatabaseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 4.66667V2.66667C7.3335 2.29848 7.63196 2 8.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V5.33333C1.3335 4.96515 1.63198 4.66667 2.00016 4.66667H7.3335ZM3.3335 10.6667V12H6.66683V10.6667H3.3335ZM9.3335 10.6667V12H12.6668V10.6667H9.3335ZM9.3335 8.66667V10H12.6668V8.66667H9.3335ZM9.3335 6.66667V8H12.6668V6.66667H9.3335ZM3.3335 8.66667V10H6.66683V8.66667H3.3335Z" fill="currentColor"/>
    </svg>
  )
}
