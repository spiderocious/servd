import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartAdd2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.0002 2C13.0252 2 14.6668 3.66667 14.6668 6C14.6668 6.95007 14.4596 7.81727 14.1154 8.6044C13.5018 8.22133 12.7768 8 12.0002 8C9.79103 8 8.00016 9.79087 8.00016 12C8.00016 12.7337 8.1977 13.4212 8.54243 14.0123C8.3375 14.1338 8.15456 14.2407 8.00016 14.3333C6.3335 13.3333 1.3335 10.6667 1.3335 6C1.3335 3.66667 3.00016 2 5.00016 2C6.24014 2 7.3335 2.66667 8.00016 3.33333C8.66683 2.66667 9.76016 2 11.0002 2ZM12.6668 11.3333V9.33333H11.3335V11.3333H9.3335V12.6667H11.3328L11.3335 14.6667H12.6668L12.6662 12.6667H14.6668V11.3333H12.6668Z" fill="currentColor"/>
    </svg>
  )
}
