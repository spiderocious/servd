import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDownBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2H2.66667C2.29848 2 2 2.29848 2 2.66667V13.3333C2 13.7015 2.29848 14 2.66667 14H13.3333C13.7015 14 14 13.7015 14 13.3333V2.66667C14 2.29848 13.7015 2 13.3333 2ZM3.33333 12.6667V3.33333H12.6667V12.6667H3.33333ZM10.6667 10.6667H5.33333V9.33333H8.39053L4.86193 5.80474L5.80474 4.86193L9.33333 8.39053V5.33333H10.6667V10.6667Z" fill="currentColor"/>
    </svg>
  )
}
