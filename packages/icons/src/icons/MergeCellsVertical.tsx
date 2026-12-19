import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MergeCellsVertical({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333ZM12.6667 7.33333V3.33333H8.66733V4.66667H10L8 6.66667L6 4.66667H7.33333V3.33333H3.33333V7.33333H4.66667V8.66667H3.33333V12.6667H7.33333V11.3333H6L8 9.33333L10 11.3333H8.66733V12.6667H12.6667V8.66667H11.3333V7.33333H12.6667ZM7.33333 8.66667H6V7.33333H7.33333V8.66667ZM10 8.66667H8.66667V7.33333H10V8.66667Z" fill="currentColor"/>
    </svg>
  )
}
