import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DeviceLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6667 5.33337H14C14.3682 5.33337 14.6667 5.63185 14.6667 6.00004V14C14.6667 14.3682 14.3682 14.6667 14 14.6667H8.66667C8.29847 14.6667 8 14.3682 8 14V13.3334H2.66667C2.29848 13.3334 2 13.0349 2 12.6667V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H12C12.3682 1.33337 12.6667 1.63185 12.6667 2.00004V5.33337ZM11.3333 5.33337V2.66671H3.33333V12H8V6.00004C8 5.63185 8.29847 5.33337 8.66667 5.33337H11.3333ZM9.33333 6.66671V13.3334H13.3333V6.66671H9.33333Z" fill="currentColor"/>
    </svg>
  )
}
