import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Book3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2.66671H4.66667C3.93029 2.66671 3.33333 3.26366 3.33333 4.00004C3.33333 4.73642 3.93029 5.33337 4.66667 5.33337H14V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H4.66667C3.19391 14.6667 2 13.4728 2 12V4.00004C2 2.52728 3.19391 1.33337 4.66667 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V2.66671ZM13.3333 4.66671H4.66667C4.29848 4.66671 4 4.36823 4 4.00004C4 3.63185 4.29848 3.33337 4.66667 3.33337H13.3333V4.66671Z" fill="currentColor"/>
    </svg>
  )
}
