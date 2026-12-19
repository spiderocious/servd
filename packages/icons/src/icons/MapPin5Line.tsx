import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPin5Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 12.3235L10.8282 9.49499C12.3904 7.93292 12.3904 5.40026 10.8282 3.83816C9.26617 2.27606 6.7335 2.27606 5.17141 3.83816C3.60931 5.40026 3.60931 7.93292 5.17141 9.49499L7.99984 12.3235ZM11.7711 10.4379L7.99984 14.2091L4.2286 10.4379C2.1458 8.35505 2.1458 4.97815 4.2286 2.89535C6.3114 0.812552 9.6883 0.812552 11.7711 2.89535C13.8538 4.97815 13.8538 8.35505 11.7711 10.4379ZM3.33317 14.6666H12.6665V15.9999H3.33317V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
