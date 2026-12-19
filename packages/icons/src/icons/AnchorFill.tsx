import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AnchorFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 6.58257V13.2853C11.0793 12.9829 12.9914 11.0615 13.2922 8.63712H11.3335L13.803 4.66658C14.3528 5.6408 14.6668 6.76712 14.6668 7.96719C14.6668 11.6672 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6672 1.3335 7.96719C1.3335 6.76712 1.64748 5.6408 2.19738 4.66658L4.66683 8.63712H2.70809C3.00892 11.0615 4.92102 12.9829 7.3335 13.2853V6.58257C6.18334 6.28654 5.3335 5.24248 5.3335 3.99992C5.3335 2.52716 6.5274 1.33325 8.00016 1.33325C9.4729 1.33325 10.6668 2.52716 10.6668 3.99992C10.6668 5.24248 9.81696 6.28654 8.66683 6.58257ZM8.00016 5.33325C8.73656 5.33325 9.3335 4.7363 9.3335 3.99992C9.3335 3.26354 8.73656 2.66659 8.00016 2.66659C7.26376 2.66659 6.66683 3.26354 6.66683 3.99992C6.66683 4.7363 7.26376 5.33325 8.00016 5.33325Z" fill="currentColor"/>
    </svg>
  )
}
