import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookletLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3368 1.33337C14.0714 1.33337 14.6668 1.93218 14.6668 2.66057V13.3395C14.6668 14.0725 14.0718 14.6667 13.3368 14.6667H2.66683V12H1.3335V10.6667H2.66683V8.66671H1.3335V7.33337H2.66683V5.33337H1.3335V4.00004H2.66683V1.33337H13.3368ZM5.3335 2.66671H4.00016V13.3334H5.3335V2.66671ZM13.3335 2.66671H6.66683V13.3334H13.3335V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
