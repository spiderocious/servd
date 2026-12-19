import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Speaker2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2ZM8 11.3333C6.15905 11.3333 4.66667 9.84093 4.66667 8C4.66667 6.15905 6.15905 4.66667 8 4.66667C9.84093 4.66667 11.3333 6.15905 11.3333 8C11.3333 9.84093 9.84093 11.3333 8 11.3333ZM8 12.6667C10.5773 12.6667 12.6667 10.5773 12.6667 8C12.6667 5.42267 10.5773 3.33333 8 3.33333C5.42267 3.33333 3.33333 5.42267 3.33333 8C3.33333 10.5773 5.42267 12.6667 8 12.6667ZM8 9.33333C8.7364 9.33333 9.33333 8.7364 9.33333 8C9.33333 7.2636 8.7364 6.66667 8 6.66667C7.2636 6.66667 6.66667 7.2636 6.66667 8C6.66667 8.7364 7.2636 9.33333 8 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
