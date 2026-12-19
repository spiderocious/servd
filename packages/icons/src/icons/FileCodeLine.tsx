import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCodeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457ZM11.7713 8.00004L9.4142 10.357L8.4714 9.41424L9.8856 8.00004L8.4714 6.58583L9.4142 5.64302L11.7713 8.00004ZM4.22877 8.00004L6.58579 5.64302L7.5286 6.58583L6.11438 8.00004L7.5286 9.41424L6.58579 10.357L4.22877 8.00004Z" fill="currentColor"/>
    </svg>
  )
}
