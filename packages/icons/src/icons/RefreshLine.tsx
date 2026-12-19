import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RefreshLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.64188 2.955C4.81054 1.94451 6.33396 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 9.42398 14.2203 10.7438 13.4596 11.827L11.3335 7.99992H13.3335C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659C6.56671 2.66659 5.26534 3.2321 4.30698 4.1522L3.64188 2.955ZM12.3584 13.0449C11.1898 14.0553 9.66636 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 6.57582 1.78002 5.25603 2.5407 4.17288L4.66683 7.99992H2.66683C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C9.43363 13.3333 10.735 12.7677 11.6934 11.8477L12.3584 13.0449Z" fill="currentColor"/>
    </svg>
  )
}
