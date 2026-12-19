import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function UserSmileFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM4.66683 8.00016C4.66683 9.8411 6.15922 11.3335 8.00016 11.3335C9.8411 11.3335 11.3335 9.8411 11.3335 8.00016H10.0002C10.0002 9.10476 9.10476 10.0002 8.00016 10.0002C6.89556 10.0002 6.00016 9.10476 6.00016 8.00016H4.66683Z" fill="currentColor"/>
    </svg>
  )
}
