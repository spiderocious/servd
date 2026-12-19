import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBag2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3368 14.6666H2.67008C2.3019 14.6666 2.00342 14.3682 2.00342 14V1.99998C2.00342 1.63179 2.3019 1.33331 2.67008 1.33331H13.3368C13.705 1.33331 14.0034 1.63179 14.0034 1.99998V14C14.0034 14.3682 13.705 14.6666 13.3368 14.6666ZM12.6701 13.3333V2.66665H3.33675V13.3333H12.6701ZM6.00342 3.99998V5.33331C6.00342 6.43788 6.89883 7.33331 8.00343 7.33331C9.10796 7.33331 10.0034 6.43788 10.0034 5.33331V3.99998H11.3368V5.33331C11.3368 7.17425 9.84436 8.66665 8.00343 8.66665C6.16247 8.66665 4.67008 7.17425 4.67008 5.33331V3.99998H6.00342Z" fill="currentColor"/>
    </svg>
  )
}
