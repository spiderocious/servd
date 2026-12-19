import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LayoutGridLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM7.3335 8.66667H2.66683V12.6667H7.3335V8.66667ZM13.3335 8.66667H8.66683V12.6667H13.3335V8.66667ZM7.3335 3.33333H2.66683V7.33333H7.3335V3.33333ZM13.3335 3.33333H8.66683V7.33333H13.3335V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
