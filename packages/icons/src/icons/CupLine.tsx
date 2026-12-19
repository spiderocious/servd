import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CupLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 8.66667V3.33333H4.00016V8.66667C4.00016 9.40307 4.59712 10 5.3335 10H9.3335C10.0699 10 10.6668 9.40307 10.6668 8.66667ZM3.3335 2H13.3335C14.0699 2 14.6668 2.59695 14.6668 3.33333V5.33333C14.6668 6.06971 14.0699 6.66667 13.3335 6.66667H12.0002V8.66667C12.0002 10.1394 10.8062 11.3333 9.3335 11.3333H5.3335C3.86074 11.3333 2.66683 10.1394 2.66683 8.66667V2.66667C2.66683 2.29848 2.96531 2 3.3335 2ZM12.0002 3.33333V5.33333H13.3335V3.33333H12.0002ZM1.3335 12.6667H13.3335V14H1.3335V12.6667Z" fill="currentColor"/>
    </svg>
  )
}
