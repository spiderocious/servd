import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InsertColumnLeft({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 2C13.7014 2 13.9998 2.29848 13.9998 2.66667V13.3333C13.9998 13.7015 13.7014 14 13.3332 14H9.33317C8.96497 14 8.6665 13.7015 8.6665 13.3333V2.66667C8.6665 2.29848 8.96497 2 9.33317 2H13.3332ZM12.6665 3.33333H9.99984V12.6667H12.6665V3.33333ZM3.99984 4.66667C5.84078 4.66667 7.33317 6.15905 7.33317 8C7.33317 9.84093 5.84078 11.3333 3.99984 11.3333C2.15889 11.3333 0.666504 9.84093 0.666504 8C0.666504 6.15905 2.15889 4.66667 3.99984 4.66667ZM4.6665 6H3.33317V7.33267L1.99984 7.33333V8.66667L3.33317 8.666V10H4.6665V8.666L5.99984 8.66667V7.33333L4.6665 7.33267V6Z" fill="currentColor"/>
    </svg>
  )
}
