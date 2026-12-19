import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCheckLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 13.3334V14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9999 4.66671V9.33337H12.6667V5.33337H10V2.66671H3.33333V13.3334H8ZM9.64307 12.9765L12.0001 15.3335L15.2999 12.0337L14.3571 11.0908L12.0001 13.4479L10.5859 12.0337L9.64307 12.9765Z" fill="currentColor"/>
    </svg>
  )
}
