import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBasket3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.59667 2.29813L4.41241 6.66666H11.5884L9.4041 2.29813L10.5966 1.70184L13.0791 6.66666H15.5022L15.3172 7.48109L13.6505 14.8144L13.5325 15.3333H2.46823L2.3503 14.8144L0.68363 7.48109L0.498535 6.66666H2.9217L5.4041 1.70184L6.59667 2.29813Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/>
    </svg>
  )
}
