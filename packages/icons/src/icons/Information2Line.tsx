import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Information2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM8.00016 13.3335C10.9457 13.3335 13.3335 10.9457 13.3335 8.00016C13.3335 5.05464 10.9457 2.66683 8.00016 2.66683C5.05464 2.66683 2.66683 5.05464 2.66683 8.00016C2.66683 10.9457 5.05464 13.3335 8.00016 13.3335ZM8.66683 7.00016V10.0002H9.3335V11.3335H6.66683V10.0002H7.3335V8.3335H6.66683V7.00016H8.66683ZM9.00016 5.3335C9.00016 5.88578 8.55243 6.3335 8.00016 6.3335C7.4479 6.3335 7.00016 5.88578 7.00016 5.3335C7.00016 4.78121 7.4479 4.3335 8.00016 4.3335C8.55243 4.3335 9.00016 4.78121 9.00016 5.3335Z" fill="currentColor"/>
    </svg>
  )
}
