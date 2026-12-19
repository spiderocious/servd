import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBag3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.33675 1.33331H11.6701C11.8799 1.33331 12.0775 1.43211 12.2034 1.59998L14.0034 3.99998V14C14.0034 14.3682 13.705 14.6666 13.3368 14.6666H2.67008C2.3019 14.6666 2.00342 14.3682 2.00342 14V3.99998L3.80342 1.59998C3.92932 1.43211 4.12692 1.33331 4.33675 1.33331ZM12.6701 5.33331H3.33675V13.3333H12.6701V5.33331ZM12.3368 3.99998L11.3368 2.66665H4.67008L3.67008 3.99998H12.3368ZM6.00342 6.66665V7.99998C6.00342 9.10458 6.89883 9.99998 8.00343 9.99998C9.10796 9.99998 10.0034 9.10458 10.0034 7.99998V6.66665H11.3368V7.99998C11.3368 9.84091 9.84436 11.3333 8.00343 11.3333C6.16247 11.3333 4.67008 9.84091 4.67008 7.99998V6.66665H6.00342Z" fill="currentColor"/>
    </svg>
  )
}
