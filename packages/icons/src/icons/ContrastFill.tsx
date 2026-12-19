import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContrastFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6644C4.31826 14.6644 1.3335 11.6797 1.3335 7.99772C1.3335 4.31583 4.31826 1.33105 8.00016 1.33105C11.682 1.33105 14.6668 4.31583 14.6668 7.99772C14.6668 11.6797 11.682 14.6644 8.00016 14.6644ZM8.00016 13.3311V2.66439C5.05464 2.66439 2.66683 5.05221 2.66683 7.99772C2.66683 10.9433 5.05464 13.3311 8.00016 13.3311Z" fill="currentColor"/>
    </svg>
  )
}
