import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForwardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 9.33341H7.33333C5.02801 9.33341 3.02635 10.6335 2.02159 12.5405C2.00729 12.3623 2 12.182 2 12.0001C2 8.31821 4.98477 5.33341 8.66667 5.33341V1.66675L15.6667 7.33341L8.66667 13.0001V9.33341ZM7.33333 8.00008H10V10.2053L13.5476 7.33341L10 4.46157V6.66675H8.66667C7.053 6.66675 5.60674 7.38335 4.62875 8.51575C5.47249 8.18101 6.38694 8.00008 7.33333 8.00008Z" fill="currentColor"/>
    </svg>
  )
}
