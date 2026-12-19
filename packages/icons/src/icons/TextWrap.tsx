import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TextWrap({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 12H11C11.9205 12 12.6667 11.2538 12.6667 10.3333C12.6667 9.41287 11.9205 8.66667 11 8.66667H2V7.33334H11C12.6569 7.33334 14 8.67647 14 10.3333C14 11.9902 12.6569 13.3333 11 13.3333H10V14.6667L7.33333 12.6667L10 10.6667V12ZM2 2.66667H14V4.00001H2V2.66667ZM6 12V13.3333H2V12H6Z" fill="currentColor"/>
    </svg>
  )
}
