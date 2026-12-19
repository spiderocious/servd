import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBagLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.67008 5.33311V3.99977C4.67008 2.15883 6.16247 0.666443 8.00343 0.666443C9.84436 0.666443 11.3368 2.15883 11.3368 3.99977V5.33311H13.3368C13.705 5.33311 14.0034 5.63159 14.0034 5.99977V13.9998C14.0034 14.3679 13.705 14.6665 13.3368 14.6665H2.67008C2.3019 14.6665 2.00342 14.3679 2.00342 13.9998V5.99977C2.00342 5.63159 2.3019 5.33311 2.67008 5.33311H4.67008ZM4.67008 6.66644H3.33675V13.3331H12.6701V6.66644H11.3368V7.9998H10.0034V6.66644H6.00342V7.9998H4.67008V6.66644ZM6.00342 5.33311H10.0034V3.99977C10.0034 2.89521 9.10796 1.99977 8.00343 1.99977C6.89883 1.99977 6.00342 2.89521 6.00342 3.99977V5.33311Z" fill="currentColor"/>
    </svg>
  )
}
