import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Subscript({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.73045 2.66667L7 6.61888L10.2695 2.66667H12L7.8652 7.66474L12 12.6629V12.6667H10.2727L7 8.71061L3.72728 12.6667H2V12.6629L6.13477 7.66474L2 2.66667H3.73045ZM14.5333 10.6667C14.5333 10.3721 14.2945 10.1333 14 10.1333C13.7055 10.1333 13.4667 10.3721 13.4667 10.6667C13.4667 10.7175 13.4738 10.7667 13.4871 10.8132L12.7177 11.0331C12.6845 10.9167 12.6667 10.7937 12.6667 10.6667C12.6667 9.93027 13.2636 9.33334 14 9.33334C14.7364 9.33334 15.3333 9.93027 15.3333 10.6667C15.3333 11.0485 15.1729 11.3928 14.9157 11.6359L13.8294 12.6667H15.3333V13.3333H12.6667V12.6667L14.3671 11.0535C14.4695 10.9563 14.5333 10.8189 14.5333 10.6667Z" fill="currentColor"/>
    </svg>
  )
}
