import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LetterSpacing2({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.13322 9.33334H5.56927L6.36926 7.33334H9.63053L10.4305 9.33334H11.8665L8.66653 1.33334H7.3332L4.13322 9.33334ZM7.99987 3.25679L9.0972 6.00001H6.9026L7.99987 3.25679ZM2 10.6667V14.6667H3.33333L3.33328 13.3333H12.6666L12.6667 14.6667H14L13.9999 10.6667H12.6666V12H3.33328L3.33333 10.6667H2Z" fill="currentColor"/>
    </svg>
  )
}
