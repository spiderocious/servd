import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TerminalWindowLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 6V3.33333H2.66683V6H13.3335ZM13.3335 7.33333H2.66683V12.6667H13.3335V7.33333ZM2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM3.3335 8H5.3335V11.3333H3.3335V8ZM3.3335 4H4.66683V5.33333H3.3335V4ZM6.00016 4H7.3335V5.33333H6.00016V4Z" fill="currentColor"/>
    </svg>
  )
}
