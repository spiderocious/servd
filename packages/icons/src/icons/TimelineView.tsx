import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TimelineView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V2.66667C14.6668 2.29848 14.3684 2 14.0002 2H2.00016ZM2.66683 12.6667V3.33333H13.3335V12.6667H2.66683ZM9.3335 4.66667H4.00016V6H9.3335V4.66667ZM12.0002 10V11.3333H6.66683V10H12.0002ZM10.6668 7.33333H5.3335V8.66667H10.6668V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
