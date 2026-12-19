import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Ruler2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 14H8.66667V12H7.33333V14H6V12.6667H4.66667V14H2.66667C2.29848 14 2 13.7015 2 13.3333V11.3333H3.33333V10H2V8.66667H4V7.33333H2V6H3.33333V4.66667H2V2.66667C2 2.29848 2.29848 2 2.66667 2H6.66667C7.03487 2 7.33333 2.29848 7.33333 2.66667V8.66667H13.3333C13.7015 8.66667 14 8.96513 14 9.33333V13.3333C14 13.7015 13.7015 14 13.3333 14H11.3333V12.6667H10V14Z" fill="currentColor"/>
    </svg>
  )
}
