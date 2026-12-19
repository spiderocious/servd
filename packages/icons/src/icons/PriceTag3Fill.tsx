import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PriceTag3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.26931 1.40015L13.869 2.34295L14.8118 8.94265L8.68351 15.0708C8.42317 15.3312 8.00111 15.3312 7.74071 15.0708L1.14107 8.47125C0.880712 8.21085 0.880712 7.78878 1.14107 7.52838L7.26931 1.40015ZM9.15497 7.05698C9.67564 7.57771 10.5198 7.57771 11.0406 7.05698C11.5612 6.5363 11.5612 5.69208 11.0406 5.17138C10.5198 4.65069 9.67564 4.65069 9.15497 5.17138C8.63424 5.69208 8.63424 6.5363 9.15497 7.05698Z" fill="currentColor"/>
    </svg>
  )
}
