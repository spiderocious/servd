import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Artboard2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.3335 5.33325V10.6666H10.6668V5.33325H5.3335ZM4.00016 3.99992H12.0002V11.9999H4.00016V3.99992ZM4.00016 1.33325H5.3335V3.33325H4.00016V1.33325ZM4.00016 12.6666H5.3335V14.6666H4.00016V12.6666ZM1.3335 3.99992H3.3335V5.33325H1.3335V3.99992ZM1.3335 10.6666H3.3335V11.9999H1.3335V10.6666ZM12.6668 3.99992H14.6668V5.33325H12.6668V3.99992ZM12.6668 10.6666H14.6668V11.9999H12.6668V10.6666ZM10.6668 1.33325H12.0002V3.33325H10.6668V1.33325ZM10.6668 12.6666H12.0002V14.6666H10.6668V12.6666Z" fill="currentColor"/>
    </svg>
  )
}
