import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PenNibFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.28615 14.3213L7.1835 10.4239C7.62836 10.5427 8.12263 10.4276 8.47156 10.0787C8.9923 9.55794 8.9923 8.71374 8.47156 8.19308C7.9509 7.67234 7.1067 7.67234 6.58598 8.19308C6.237 8.54201 6.12192 9.03627 6.2407 9.48114L2.34334 13.3785L1.63623 12.6714C3.52185 10.4715 4.22896 8.03594 5.17176 3.95041L9.41443 3.479L13.1857 7.25028L12.7142 11.4929C8.62876 12.4357 6.19314 13.1428 3.99326 15.0284L3.28615 14.3213ZM11.0643 1.35768L15.2954 5.58875C15.4256 5.71893 15.4256 5.92998 15.2954 6.06016C15.2454 6.1101 15.181 6.14288 15.1112 6.15379L14.1284 6.30743L10.3572 2.5362L10.4986 1.54624C10.5247 1.364 10.6935 1.23737 10.8758 1.2634C10.9472 1.2736 11.0133 1.30668 11.0643 1.35768Z" fill="currentColor"/>
    </svg>
  )
}
