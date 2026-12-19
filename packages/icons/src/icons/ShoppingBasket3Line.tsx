import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBasket3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.40003 14.1333L1.8667 7.38666H14.1334L12.6 14.1333H3.40003Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.70654 7.38665L6.15988 2.47998" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M12.2932 7.38665L9.83984 2.47998" strokeWidth="1.28" stroke="currentColor"/>
    </svg>
  )
}
