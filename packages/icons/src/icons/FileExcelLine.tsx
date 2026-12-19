import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileExcelLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.8 8.00004L10.6667 10.6667H9.06667L8 9.14291L6.93333 10.6667H5.33333L7.2 8.00004L5.33333 5.33337H6.93333L8 6.85717L9.06667 5.33337H10V2.66671H3.33333V13.3334H12.6667V5.33337H10.6667L8.8 8.00004ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457Z" fill="currentColor"/>
    </svg>
  )
}
