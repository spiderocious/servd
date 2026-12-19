import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function User6Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99977 11.3335C10.4414 11.3335 12.5764 12.3836 13.7378 13.95L12.5098 14.5308C11.5647 13.4106 9.89804 12.6668 7.99977 12.6668C6.10149 12.6668 4.43485 13.4106 3.4897 14.5308L2.26221 13.9494C3.42368 12.3833 5.55848 11.3335 7.99977 11.3335ZM7.99977 1.3335C9.84071 1.3335 11.3331 2.82588 11.3331 4.66683V6.66683C11.3331 8.50776 9.84071 10.0002 7.99977 10.0002C6.15882 10.0002 4.66644 8.50776 4.66644 6.66683V4.66683C4.66644 2.82588 6.15882 1.3335 7.99977 1.3335Z" fill="currentColor"/>
    </svg>
  )
}
