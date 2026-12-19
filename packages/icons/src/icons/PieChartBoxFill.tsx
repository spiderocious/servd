import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PieChartBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM11.2668 8.66667H7.3335V4.73335C5.812 5.04219 4.66683 6.38736 4.66683 8C4.66683 9.84093 6.15922 11.3333 8.00016 11.3333C9.61283 11.3333 10.958 10.1881 11.2668 8.66667ZM11.2668 7.33333C11.0017 6.02725 9.9729 4.99847 8.66683 4.73335V7.33333H11.2668Z" fill="currentColor"/>
    </svg>
  )
}
