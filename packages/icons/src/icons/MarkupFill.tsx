import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MarkupFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C11.682 1.33105 14.6668 4.31583 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644ZM11.3675 12.1338L10.7931 9.83605C10.7189 9.53925 10.4522 9.33105 10.1463 9.33105H5.85402C5.5481 9.33105 5.28145 9.53925 5.20725 9.83605L4.63281 12.1338C5.55102 12.8823 6.72316 13.3311 8.00016 13.3311C9.27716 13.3311 10.4493 12.8823 11.3675 12.1338ZM6.66683 7.99772H9.3335V6.99772L8.64116 4.57461C8.5779 4.35314 8.40476 4.18002 8.1833 4.11674C7.8293 4.01559 7.4603 4.22059 7.35916 4.57461L6.66683 6.99772V7.99772Z" fill="currentColor"/>
    </svg>
  )
}
