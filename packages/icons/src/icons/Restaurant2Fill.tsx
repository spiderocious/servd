import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Restaurant2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.81474 2.53837L7.2931 7.01669L5.40746 8.90235L2.81474 6.30961C1.77334 5.26821 1.77334 3.57977 2.81474 2.53837ZM9.51204 8.09762L8.94297 8.66662L13.657 13.3807L12.7142 14.3235L8.00017 9.60942L3.28614 14.3235L2.34334 13.3807L8.56917 7.15482C8.17744 6.18352 8.58237 4.78462 9.6501 3.71689C10.9518 2.41514 12.7458 2.09855 13.657 3.00978C14.5682 3.921 14.2517 5.71497 12.9499 7.01669C11.8822 8.08449 10.4833 8.48942 9.51204 8.09762Z" fill="currentColor"/>
    </svg>
  )
}
