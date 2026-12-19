import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListCheck2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 2.66667H14V4.00001H7.33333V2.66667ZM7.33333 5.33334H11.3333V6.66667H7.33333V5.33334ZM7.33333 9.33334H14V10.6667H7.33333V9.33334ZM7.33333 12H11.3333V13.3333H7.33333V12ZM2 2.66667H6V6.66667H2V2.66667ZM3.33333 4.00001V5.33334H4.66667V4.00001H3.33333ZM2 9.33334H6V13.3333H2V9.33334ZM3.33333 10.6667V12H4.66667V10.6667H3.33333Z" fill="currentColor"/>
    </svg>
  )
}
