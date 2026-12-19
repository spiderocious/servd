import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DatabaseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 12.6667V6H2.66683V12.6667H7.3335ZM7.3335 4.66667V2.66667C7.3335 2.29848 7.63196 2 8.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V5.33333C1.3335 4.96515 1.63198 4.66667 2.00016 4.66667H7.3335ZM8.66683 3.33333V12.6667H13.3335V3.33333H8.66683ZM3.3335 10.6667H6.66683V12H3.3335V10.6667ZM9.3335 10.6667H12.6668V12H9.3335V10.6667ZM9.3335 8.66667H12.6668V10H9.3335V8.66667ZM9.3335 6.66667H12.6668V8H9.3335V6.66667ZM3.3335 8.66667H6.66683V10H3.3335V8.66667Z" fill="currentColor"/>
    </svg>
  )
}
