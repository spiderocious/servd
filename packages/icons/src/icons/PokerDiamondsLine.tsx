import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PokerDiamondsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.69055 7.15573C2.2887 7.64693 2.2887 8.35326 2.69055 8.84439L7.48377 14.7028C7.7505 15.0288 8.24897 15.0288 8.5157 14.7028L13.309 8.84439C13.7108 8.35326 13.7108 7.64693 13.309 7.15573L8.5157 1.29737C8.24897 0.971353 7.7505 0.971353 7.48377 1.29737L2.69055 7.15573ZM7.99977 2.77231L12.277 8.00006L7.99977 13.2278L3.72249 8.00006L7.99977 2.77231Z" fill="currentColor"/>
    </svg>
  )
}
