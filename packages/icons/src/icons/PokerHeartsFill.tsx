import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PokerHeartsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 5.66667C1.3335 3.64162 2.97512 2 5.00016 2C6.24027 2 7.33656 2.61563 8.00016 3.55795C8.66376 2.61563 9.76003 2 11.0002 2C13.0252 2 14.6668 3.64162 14.6668 5.66667C14.6668 10.6667 8.0001 14.3235 8.0001 14.3235C8.0001 14.3235 1.3335 10.6667 1.3335 5.66667Z" fill="currentColor"/>
    </svg>
  )
}
