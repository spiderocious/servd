import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalWifiOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.8721 0.928955L13.6572 12.7141L12.7144 13.6569L10.2593 11.2016L8.00033 14L0.459961 4.66449C1.06938 4.17165 1.72803 3.73726 2.42738 3.36986L0.929294 1.87177L1.8721 0.928955ZM8.00033 2.00002C10.8566 2.00002 13.4797 2.99792 15.5403 4.66407L11.9359 9.126L5.15003 2.34059C6.06365 2.11802 7.0182 2.00002 8.00033 2.00002Z" fill="currentColor"/>
    </svg>
  )
}
