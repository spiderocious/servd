import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PriceTag3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.26931 1.40015L13.869 2.34295L14.8118 8.94265L8.68351 15.0708C8.42317 15.3312 8.00111 15.3312 7.74071 15.0708L1.14107 8.47125C0.880712 8.21085 0.880712 7.78878 1.14107 7.52838L7.26931 1.40015ZM7.74071 2.81436L2.55528 7.99978L8.21211 13.6566L13.3976 8.47125L12.6905 3.52147L7.74071 2.81436ZM9.15497 7.05698C8.63424 6.5363 8.63424 5.69208 9.15497 5.17138C9.67564 4.65069 10.5198 4.65069 11.0406 5.17138C11.5612 5.69208 11.5612 6.5363 11.0406 7.05698C10.5198 7.57771 9.67564 7.57771 9.15497 7.05698Z" fill="currentColor"/>
    </svg>
  )
}
