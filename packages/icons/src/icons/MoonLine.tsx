import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoonLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66683 4.66683C6.66683 7.24416 8.75616 9.3335 11.3335 9.3335C12.6391 9.3335 13.8195 8.7973 14.6665 7.93316C14.6668 7.9555 14.6668 7.97783 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C8.0225 1.3335 8.04483 1.3335 8.06716 1.33382C7.20303 2.18082 6.66683 3.36121 6.66683 4.66683ZM2.66683 8.00016C2.66683 10.9457 5.05464 13.3335 8.00016 13.3335C10.039 13.3335 11.8107 12.1894 12.7082 10.5082C12.2632 10.6126 11.8025 10.6668 11.3335 10.6668C8.01976 10.6668 5.3335 7.98056 5.3335 4.66683C5.3335 4.19782 5.38772 3.73714 5.4921 3.29216C3.8109 4.18965 2.66683 5.9613 2.66683 8.00016Z" fill="currentColor"/>
    </svg>
  )
}
