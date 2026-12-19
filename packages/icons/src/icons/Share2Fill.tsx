import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Share2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.2763 6.00002L8.00013 1.72388L3.72396 6.00002H7.33333V10.6666H8.66667V6.00002H12.2763ZM2 9.33325V11.9999C2 13.1045 2.89543 13.9999 4 13.9999H12C13.1046 13.9999 14 13.1045 14 11.9999V9.33325H12.6667V11.9999C12.6667 12.3681 12.3682 12.6666 12 12.6666H4C3.63181 12.6666 3.33333 12.3681 3.33333 11.9999V9.33325H2Z" fill="currentColor"/>
    </svg>
  )
}
