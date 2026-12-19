import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CodeSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M16 8L12.2287 11.7712L11.2859 10.8284L14.1144 8L11.2859 5.17157L12.2287 4.22876L16 8ZM1.88562 8L4.71405 10.8284L3.77123 11.7712L0 8L3.77123 4.22876L4.71405 5.17157L1.88562 8Z" fill="currentColor"/>
    </svg>
  )
}
