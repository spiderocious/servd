import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM4.00016 4.66667H5.3335V6H4.00016V4.66667ZM5.3335 7.33333H4.00016V8.66667H5.3335V7.33333ZM4.00016 10H5.3335V11.3333H4.00016V10ZM12.0002 4.66667H6.66683V6H12.0002V4.66667ZM6.66683 10H12.0002V11.3333H6.66683V10ZM12.0002 7.33333H6.66683V8.66667H12.0002V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
