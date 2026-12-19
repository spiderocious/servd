import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RouteFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.6665 10V5.66667C2.6665 4.00981 4.00965 2.66667 5.6665 2.66667C7.32337 2.66667 8.6665 4.00981 8.6665 5.66667V10.3333C8.6665 11.2538 9.4127 12 10.3332 12C11.2536 12 11.9998 11.2538 11.9998 10.3333V5.88619C11.223 5.61164 10.6665 4.87081 10.6665 4C10.6665 2.89543 11.5619 2 12.6665 2C13.7711 2 14.6665 2.89543 14.6665 4C14.6665 4.87081 14.11 5.61164 13.3332 5.88619V10.3333C13.3332 11.9902 11.99 13.3333 10.3332 13.3333C8.6763 13.3333 7.33317 11.9902 7.33317 10.3333V5.66667C7.33317 4.74619 6.58698 4 5.6665 4C4.74603 4 3.99984 4.74619 3.99984 5.66667V10H5.99984L3.33317 13.3333L0.666504 10H2.6665Z" fill="currentColor"/>
    </svg>
  )
}
