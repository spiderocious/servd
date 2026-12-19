import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00033 2C10.8566 2 13.4797 2.99789 15.5403 4.66405L8.00033 14L0.459961 4.66447C2.52052 2.99806 5.14389 2 8.00033 2Z" fill="currentColor"/>
    </svg>
  )
}
