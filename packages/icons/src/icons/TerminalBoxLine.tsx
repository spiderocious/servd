import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TerminalBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM8.00016 10H12.0002V11.3333H8.00016V10ZM5.77806 8L3.89244 6.11438L4.83526 5.17157L7.6637 8L4.83526 10.8284L3.89244 9.8856L5.77806 8Z" fill="currentColor"/>
    </svg>
  )
}
