import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBag4Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 4.00002C6 2.89545 6.8954 2.00002 8 2.00002C9.1046 2.00002 10 2.89545 10 4.00002H6ZM4.66667 4.00002H2.66667C2.29848 4.00002 2 4.2985 2 4.66669V14C2 14.3682 2.29848 14.6667 2.66667 14.6667H13.3333C13.7015 14.6667 14 14.3682 14 14V4.66669C14 4.2985 13.7015 4.00002 13.3333 4.00002H11.3333C11.3333 2.15907 9.84093 0.666687 8 0.666687C6.15905 0.666687 4.66667 2.15907 4.66667 4.00002ZM6 6.66669C6 7.77129 6.8954 8.66669 8 8.66669C9.1046 8.66669 10 7.77129 10 6.66669H11.3333C11.3333 8.50762 9.84093 10 8 10C6.15905 10 4.66667 8.50762 4.66667 6.66669H6Z" fill="currentColor"/>
    </svg>
  )
}
