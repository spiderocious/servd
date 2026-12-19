import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SortDesc({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2.66667V10.6667H15.3333L12.6667 14L10 10.6667H12V2.66667H13.3333ZM8 12V13.3333H2V12H8ZM9.33333 7.33334V8.66667H2V7.33334H9.33333ZM9.33333 2.66667V4.00001H2V2.66667H9.33333Z" fill="currentColor"/>
    </svg>
  )
}
