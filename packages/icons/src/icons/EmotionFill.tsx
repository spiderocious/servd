import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EmotionFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM5.3335 8.66683C5.3335 10.1396 6.5274 11.3335 8.00016 11.3335C9.4729 11.3335 10.6668 10.1396 10.6668 8.66683H5.3335ZM5.3335 7.3335C5.88578 7.3335 6.3335 6.88576 6.3335 6.3335C6.3335 5.78121 5.88578 5.3335 5.3335 5.3335C4.78121 5.3335 4.3335 5.78121 4.3335 6.3335C4.3335 6.88576 4.78121 7.3335 5.3335 7.3335ZM10.6668 7.3335C11.2191 7.3335 11.6668 6.88576 11.6668 6.3335C11.6668 5.78121 11.2191 5.3335 10.6668 5.3335C10.1146 5.3335 9.66683 5.78121 9.66683 6.3335C9.66683 6.88576 10.1146 7.3335 10.6668 7.3335Z" fill="currentColor"/>
    </svg>
  )
}
