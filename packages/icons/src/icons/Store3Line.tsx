import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Store3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 8.66667V13.3333C14.0002 13.7015 13.7017 14 13.3335 14H2.66683C2.29864 14 2.00016 13.7015 2.00016 13.3333V8.66667H1.3335V7.33333L2.00016 4H14.0002L14.6668 7.33333V8.66667H14.0002ZM3.3335 8.66667V12.6667H12.6668V8.66667H3.3335ZM2.69324 7.33333H13.3071L12.9071 5.33333H3.09324L2.69324 7.33333ZM4.00016 9.33333H9.3335V11.3333H4.00016V9.33333ZM2.00016 2H14.0002V3.33333H2.00016V2Z" fill="currentColor"/>
    </svg>
  )
}
