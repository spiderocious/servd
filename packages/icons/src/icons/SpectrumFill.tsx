import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpectrumFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.7998 1.33723C14.1609 1.3953 14.6671 2.16665 14.6671 7.99999L14.6632 8.79932C14.6051 14.1605 13.8337 14.6667 8.0004 14.6667L7.20107 14.6627C2.09525 14.6075 1.39298 13.9052 1.33767 8.79932L1.33398 7.79379L1.33767 7.20059C1.39436 1.96715 2.13076 1.36017 7.59233 1.33423L8.7998 1.33723ZM5.50042 4.66665H5.11154C4.88843 4.66665 4.70366 4.83113 4.67191 5.04542L4.66709 5.11109V7.55552C4.66709 7.77879 4.83158 7.96345 5.04587 7.99519L5.11154 7.99999H5.50042C6.8366 7.99999 7.92793 9.04825 7.99693 10.3672L8.0004 10.5V10.8889C8.0004 11.1121 8.16493 11.2968 8.3792 11.3285L8.44487 11.3333H10.8893C11.1124 11.3333 11.2972 11.1689 11.3289 10.9546L11.3337 10.8889V10.5C11.3337 7.33586 8.81453 4.76011 5.67242 4.66913L5.50042 4.66665Z" fill="currentColor"/>
    </svg>
  )
}
