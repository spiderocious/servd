import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpSLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99993 7.2191L4.70013 10.519L3.75732 9.57616L7.99993 5.3335L12.2426 9.57616L11.2998 10.519L7.99993 7.2191Z" fill="currentColor"/>
    </svg>
  )
}
