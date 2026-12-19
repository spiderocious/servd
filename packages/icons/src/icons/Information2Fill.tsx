import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Information2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM8.00016 6.3335C8.55243 6.3335 9.00016 5.88578 9.00016 5.3335C9.00016 4.78121 8.55243 4.3335 8.00016 4.3335C7.4479 4.3335 7.00016 4.78121 7.00016 5.3335C7.00016 5.88578 7.4479 6.3335 8.00016 6.3335ZM9.3335 10.0002H8.66683V7.00016H6.66683V8.3335H7.3335V10.0002H6.66683V11.3335H9.3335V10.0002Z" fill="currentColor"/>
    </svg>
  )
}
