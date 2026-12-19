import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalCellular2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 8.66671H5.3335V14H1.3335V8.66671ZM10.6668 12.6667H14.6668V14H10.6668V12.6667ZM6.00016 5.33337H10.0002V14H6.00016V5.33337ZM2.66683 10V12.6667H4.00016V10H2.66683ZM7.3335 6.66671V12.6667H8.66683V6.66671H7.3335Z" fill="currentColor"/>
    </svg>
  )
}
