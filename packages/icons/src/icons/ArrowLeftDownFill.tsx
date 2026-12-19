import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.24069 8.70084L11.5405 12.0007H3.99805V4.45822L7.29789 7.75804L11.0691 3.98682L12.0119 4.92962L8.24069 8.70084Z" fill="currentColor"/>
    </svg>
  )
}
