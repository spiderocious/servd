import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Space({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 6V8.66667H13.3335V6H14.6668V9.33333C14.6668 9.70153 14.3684 10 14.0002 10H2.00016C1.63198 10 1.3335 9.70153 1.3335 9.33333V6H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
