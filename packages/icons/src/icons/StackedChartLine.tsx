import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StackedChartLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 5.33341V13.3334H2V5.33341H5.33333ZM9.66667 2.66675V13.3334H6.33333V2.66675H9.66667ZM14 6.00008V13.3334H10.6667V6.00008H14ZM12 12.0001H12.6667V11.3334H12V12.0001ZM7.66667 12.0001H8.33333V10.6667H7.66667V12.0001ZM3.33333 12.0001H4V9.33342H3.33333V12.0001ZM12 10.0001H12.6667V7.33342H12V10.0001ZM7.66667 9.33342H8.33333V4.00008H7.66667V9.33342ZM3.33333 8.00008H4V6.66675H3.33333V8.00008Z" fill="currentColor"/>
    </svg>
  )
}
