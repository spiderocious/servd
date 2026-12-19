import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00083 3.01902C9.56683 1.61333 11.9868 1.66 13.4952 3.17157C15.0037 4.68315 15.0555 7.09133 13.6526 8.662L8.00009 14.3233L2.34775 8.662C0.944862 7.09133 0.997302 4.67934 2.50507 3.17157C4.01454 1.6621 6.43029 1.61125 8.00083 3.01902Z" fill="currentColor"/>
    </svg>
  )
}
