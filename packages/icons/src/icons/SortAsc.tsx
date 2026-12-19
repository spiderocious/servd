import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SortAsc({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 2L15.3333 5.33333H13.3333V13.3333H12V5.33333H10L12.6667 2ZM9.33333 12V13.3333H2V12H9.33333ZM9.33333 7.33333V8.66667H2V7.33333H9.33333ZM8 2.66667V4H2V2.66667H8Z" fill="currentColor"/>
    </svg>
  )
}
