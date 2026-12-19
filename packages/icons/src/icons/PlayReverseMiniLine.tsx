import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PlayReverseMiniLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0002 5.65469V10.3452L5.97964 7.99998L10.0002 5.65469ZM10.8322 3.62573L3.82705 7.71205C3.66804 7.80478 3.61432 8.00891 3.70708 8.16791C3.73606 8.21758 3.77738 8.25892 3.82705 8.28792L10.8322 12.3742C10.9912 12.467 11.1953 12.4132 11.288 12.2542C11.3178 12.2032 11.3335 12.1453 11.3335 12.0863V3.91366C11.3335 3.72956 11.1842 3.58032 11.0002 3.58032C10.9411 3.58032 10.8832 3.59599 10.8322 3.62573Z" fill="currentColor"/>
    </svg>
  )
}
