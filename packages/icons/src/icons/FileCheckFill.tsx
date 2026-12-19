import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCheckFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.9999 4.66671L10.6667 1.33337H2.66567C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H8.2276C8.0802 14.2496 8 13.8009 8 13.3334C8 11.1242 9.79087 9.33337 12 9.33337C12.7285 9.33337 13.4116 9.52817 13.9999 9.86844L13.9999 4.66671ZM9.64307 12.9765L12.0001 15.3335L15.2999 12.0337L14.3571 11.0908L12.0001 13.4479L10.5859 12.0337L9.64307 12.9765Z" fill="currentColor"/>
    </svg>
  )
}
