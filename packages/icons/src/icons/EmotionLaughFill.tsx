import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EmotionLaughFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335ZM8.00016 7.3335C6.66683 7.3335 5.55572 7.5557 4.66683 8.00016C4.66683 9.8411 6.15922 11.3335 8.00016 11.3335C9.8411 11.3335 11.3335 9.8411 11.3335 8.00016C10.4446 7.5557 9.3335 7.3335 8.00016 7.3335ZM5.66683 4.66683C4.89878 4.66683 4.25207 5.18636 4.05895 5.89316L4.03342 6.00054H7.30023C7.14596 5.23961 6.47328 4.66683 5.66683 4.66683ZM10.3335 4.66683C9.56543 4.66683 8.91876 5.18636 8.72563 5.89316L8.7001 6.00054H11.9669C11.8126 5.23961 11.14 4.66683 10.3335 4.66683Z" fill="currentColor"/>
    </svg>
  )
}
