import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpWideLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00008 5.5791L13.9787 8.74422L13.3548 9.92261L8.00008 7.08775L2.64534 9.92261L2.02148 8.74422L8.00008 5.5791Z" fill="currentColor"/>
    </svg>
  )
}
