import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PolaroidFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.7724 6.66667C13.2233 5.11308 11.7416 4 10 4C7.79087 4 6 5.79086 6 8C6 10.2091 7.79087 12 10 12C11.7416 12 13.2233 10.8869 13.7724 9.33333H14V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V6.66667H13.7724ZM3.33333 4V6H4.66667V4H3.33333ZM10 10.6667C8.52727 10.6667 7.33333 9.47273 7.33333 8C7.33333 6.52724 8.52727 5.33333 10 5.33333C11.4727 5.33333 12.6667 6.52724 12.6667 8C12.6667 9.47273 11.4727 10.6667 10 10.6667ZM10 9.33333C10.7364 9.33333 11.3333 8.7364 11.3333 8C11.3333 7.2636 10.7364 6.66667 10 6.66667C9.2636 6.66667 8.66667 7.2636 8.66667 8C8.66667 8.7364 9.2636 9.33333 10 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
