import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MickeyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.3332 1.3335C13.99 1.3335 15.3332 2.67664 15.3332 4.3335C15.3332 5.78892 14.2968 7.0023 12.9217 7.27576C13.1866 7.90836 13.3332 8.60383 13.3332 9.3335C13.3332 12.279 10.9454 14.6668 7.99984 14.6668C5.05432 14.6668 2.6665 12.279 2.6665 9.3335C2.6665 8.60383 2.81304 7.90836 3.0783 7.2749C1.70292 7.0023 0.666504 5.78892 0.666504 4.3335C0.666504 2.67664 2.00965 1.3335 3.6665 1.3335C5.26836 1.3335 6.57698 2.58894 6.6621 4.16956C7.0897 4.05889 7.5379 4.00016 7.99984 4.00016C8.46177 4.00016 8.90997 4.05889 9.33744 4.16928C9.4227 2.58894 10.7313 1.3335 12.3332 1.3335Z" fill="currentColor"/>
    </svg>
  )
}
