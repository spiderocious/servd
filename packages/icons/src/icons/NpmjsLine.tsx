import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NpmjsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3338 2C13.702 2 14.0005 2.29848 14.0005 2.66667V13.3333C14.0005 13.7015 13.702 14 13.3338 14H2.66715C2.29896 14 2.00049 13.7015 2.00049 13.3333V2.66667C2.00049 2.29848 2.29896 2 2.66715 2H13.3338ZM12.6672 3.33333H3.33382V12.6667H12.6672V3.33333ZM11.3338 4.66667V11.3333H9.66717V6.33333H8.0005V11.3333H4.66715V4.66667H11.3338Z" fill="currentColor"/>
    </svg>
  )
}
