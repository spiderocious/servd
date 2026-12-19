import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InstallLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 1.33337V2.66671H3.33333L3.33267 9.33337H12.666L12.6667 2.66671H10V1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H6ZM12.666 10.6667H3.33267L3.33333 13.3334H12.6667L12.666 10.6667ZM11.3333 11.3334V12.6667H10V11.3334H11.3333ZM8.66667 1.33337V4.66671H10.6667L8 7.33337L5.33333 4.66671H7.33333V1.33337H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
