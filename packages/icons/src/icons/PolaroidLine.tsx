import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PolaroidLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 4H12.6667V3.33333H3.33333V12.6667H12.6667V12H14V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V4ZM4 4H5.33333V6H4V4ZM10 10.6667C11.4727 10.6667 12.6667 9.47273 12.6667 8C12.6667 6.52724 11.4727 5.33333 10 5.33333C8.52727 5.33333 7.33333 6.52724 7.33333 8C7.33333 9.47273 8.52727 10.6667 10 10.6667ZM10 12C7.79087 12 6 10.2091 6 8C6 5.79086 7.79087 4 10 4C12.2091 4 14 5.79086 14 8C14 10.2091 12.2091 12 10 12ZM10 9.33333C9.2636 9.33333 8.66667 8.7364 8.66667 8C8.66667 7.2636 9.2636 6.66667 10 6.66667C10.7364 6.66667 11.3333 7.2636 11.3333 8C11.3333 8.7364 10.7364 9.33333 10 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
