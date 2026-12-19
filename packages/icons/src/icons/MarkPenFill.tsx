import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MarkPenFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.633 1.59345L14.4042 5.36469C14.6646 5.62504 14.6646 6.04715 14.4042 6.3075L9.21884 11.4929L7.80457 11.9643L6.86177 12.9071C6.60144 13.1675 6.17934 13.1675 5.91898 12.9071L3.09056 10.0787C2.83021 9.8184 2.83021 9.39627 3.09056 9.13593L4.03337 8.19313L4.50477 6.77893L9.69024 1.59345C9.95057 1.33311 10.3727 1.33311 10.633 1.59345ZM11.1044 3.95048L6.86177 8.19313L7.80457 9.13593L12.0472 4.89329L11.1044 3.95048ZM2.85486 11.2573L4.74048 13.1429L3.79766 14.0857L0.969238 13.1429L2.85486 11.2573Z" fill="currentColor"/>
    </svg>
  )
}
