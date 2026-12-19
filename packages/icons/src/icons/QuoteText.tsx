import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuoteText({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2.66667H2V4.00001H14V2.66667ZM14 7.33334H5.33333V8.66667H14V7.33334ZM14 12H5.33333V13.3333H14V12ZM3.33333 7.33334H2V13.3333H3.33333V7.33334Z" fill="currentColor"/>
    </svg>
  )
}
