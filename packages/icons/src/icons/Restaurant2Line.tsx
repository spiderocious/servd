import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Restaurant2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.51204 8.09771L8.94297 8.66678L13.657 13.3808L12.7142 14.3236L8.00017 9.60958L3.28614 14.3236L2.34334 13.3808L8.56917 7.15491C8.17744 6.18364 8.58237 4.78475 9.6501 3.71701C10.9518 2.41526 12.7458 2.09868 13.657 3.0099C14.5682 3.92113 14.2517 5.71509 12.9499 7.01685C11.8822 8.08458 10.4833 8.48951 9.51204 8.09771ZM2.81474 2.53849L7.2931 7.01685L5.40746 8.90244L2.81474 6.30973C1.77334 5.26833 1.77334 3.57989 2.81474 2.53849ZM12.0071 6.07402C12.8453 5.23588 13.0181 4.25657 12.7142 3.95271C12.4104 3.64885 11.431 3.82167 10.5929 4.65981C9.75477 5.49796 9.58197 6.47728 9.88584 6.78111C10.1896 7.08498 11.169 6.91218 12.0071 6.07402Z" fill="currentColor"/>
    </svg>
  )
}
