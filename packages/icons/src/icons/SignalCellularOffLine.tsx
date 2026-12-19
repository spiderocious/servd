import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SignalCellularOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.8047 13.862L13.862 14.8047L13.0573 14H10.6667V11.6094L10 10.9427V14H6V6.94273L1.19531 2.13802L2.13802 1.19531L14.8047 13.862ZM5.33333 14H1.33333V8.66667H5.33333V14ZM2.66667 12.6667H4V10H2.66667V12.6667ZM7.33333 12.6667H8.66667V9.6094L7.33333 8.27607V12.6667ZM14.6667 11.8385L13.3333 10.5052V3.33333H12V9.17187L10.6667 7.83853V2H14.6667V11.8385ZM10 7.17187L8.16147 5.33333H10V7.17187Z" fill="currentColor"/>
    </svg>
  )
}
