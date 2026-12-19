import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipBackLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 2.66675C5.03485 2.66675 5.33333 2.96523 5.33333 3.33341V7.55561L12.1485 3.01223C12.3016 2.91012 12.5085 2.95151 12.6107 3.10469C12.6472 3.15944 12.6667 3.22378 12.6667 3.28959V12.7105C12.6667 12.8947 12.5174 13.0439 12.3333 13.0439C12.2675 13.0439 12.2032 13.0244 12.1485 12.9879L5.33333 8.44455V12.6667C5.33333 13.0349 5.03485 13.3334 4.66667 13.3334C4.29848 13.3334 4 13.0349 4 12.6667V3.33341C4 2.96523 4.29848 2.66675 4.66667 2.66675ZM11.3333 5.1581L7.0704 8.00008L11.3333 10.8421V5.1581Z" fill="currentColor"/>
    </svg>
  )
}
