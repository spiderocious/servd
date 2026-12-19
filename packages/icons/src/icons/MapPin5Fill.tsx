import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPin5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.7711 10.4379L7.99984 14.2091L4.2286 10.4379C2.1458 8.35505 2.1458 4.97815 4.2286 2.89535C6.3114 0.812552 9.6883 0.812552 11.7711 2.89535C13.8538 4.97815 13.8538 8.35505 11.7711 10.4379ZM3.33317 14.6666H12.6665V15.9999H3.33317V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
