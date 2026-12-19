import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListCheck3({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33322 4.00001V6.00001H3.33322V4.00001H5.33322ZM1.99989 2.66667V7.33334H6.66657V2.66667H1.99989ZM8.66657 2.66667H13.9999V4.00001H8.66657V2.66667ZM8.66657 7.33334H13.9999V8.66667H8.66657V7.33334ZM8.66657 12H13.9999V13.3333H8.66657V12ZM7.13797 10.8047L6.19515 9.86194L3.99989 12.0572L2.80462 10.8619L1.86182 11.8047L3.99989 13.9428L7.13797 10.8047Z" fill="currentColor"/>
    </svg>
  )
}
