import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 2H2.66667C2.29848 2 2 2.29848 2 2.66667V13.3333C2 13.7015 2.29848 14 2.66667 14H13.3333C13.7015 14 14 13.7015 14 13.3333V2.66667C14 2.29848 13.7015 2 13.3333 2ZM3.33333 12.6667V3.33333H12.6667V12.6667H3.33333ZM11.7713 8L8 11.7712L7.0572 10.8284L9.21893 8.66667H4.22877V7.33333H9.21893L7.0572 5.17155L8 4.22874L11.7713 8Z" fill="currentColor"/>
    </svg>
  )
}
