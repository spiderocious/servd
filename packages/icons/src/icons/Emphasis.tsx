import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Emphasis({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 12.6667C8.55243 12.6667 9.00016 13.1144 9.00016 13.6667C9.00016 14.2189 8.55243 14.6667 8.00016 14.6667C7.4479 14.6667 7.00016 14.2189 7.00016 13.6667C7.00016 13.1144 7.4479 12.6667 8.00016 12.6667ZM4.3335 12.6667C4.88578 12.6667 5.3335 13.1144 5.3335 13.6667C5.3335 14.2189 4.88578 14.6667 4.3335 14.6667C3.78121 14.6667 3.3335 14.2189 3.3335 13.6667C3.3335 13.1144 3.78121 12.6667 4.3335 12.6667ZM11.6668 12.6667C12.2191 12.6667 12.6668 13.1144 12.6668 13.6667C12.6668 14.2189 12.2191 14.6667 11.6668 14.6667C11.1146 14.6667 10.6668 14.2189 10.6668 13.6667C10.6668 13.1144 11.1146 12.6667 11.6668 12.6667ZM12.0002 2V3.33333H5.3335V6H11.3335V7.33333H5.3335V10H12.0002V11.3333H4.00016V2H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
