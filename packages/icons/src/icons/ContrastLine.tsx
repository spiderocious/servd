import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContrastLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C11.682 1.33105 14.6668 4.31583 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644ZM8.00016 13.3311C10.9457 13.3311 13.3335 10.9433 13.3335 7.99772C13.3335 5.05221 10.9457 2.66439 8.00016 2.66439C5.05464 2.66439 2.66683 5.05221 2.66683 7.99772C2.66683 10.9433 5.05464 13.3311 8.00016 13.3311ZM8.00016 11.9977V3.99772C10.2093 3.99772 12.0002 5.78859 12.0002 7.99772C12.0002 10.2069 10.2093 11.9977 8.00016 11.9977Z" fill="currentColor"/>
    </svg>
  )
}
