import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InformationOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1621 12.2193C14.1026 11.0701 14.6668 9.60103 14.6668 8.00016C14.6668 4.31826 11.682 1.3335 8.00016 1.3335C6.39932 1.3335 4.93026 1.89774 3.78101 2.8382L7.94296 7.00016H8.66683V7.72403L13.1621 12.2193ZM6.66683 7.60963L2.8382 3.78101C1.89774 4.93026 1.3335 6.39932 1.3335 8.00016C1.3335 11.682 4.31826 14.6668 8.00016 14.6668C9.60103 14.6668 11.0701 14.1026 12.2193 13.1621L9.3335 10.2763V11.3335H6.66683V10.0002H7.3335V8.3335H6.66683V7.60963ZM9.05736 10.0002H8.66683V9.60963L9.05736 10.0002ZM9.00016 5.3335C9.00016 5.88578 8.55243 6.3335 8.00016 6.3335C7.4479 6.3335 7.00016 5.88578 7.00016 5.3335C7.00016 4.78121 7.4479 4.3335 8.00016 4.3335C8.55243 4.3335 9.00016 4.78121 9.00016 5.3335Z" fill="currentColor"/>
    </svg>
  )
}
