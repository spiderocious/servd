import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RestaurantLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 1.33331V14.6666H12.6667V9.99998H10V5.33331C10 3.12417 11.7909 1.33331 14 1.33331ZM12.6667 3.01998C12.1133 3.33331 11.3333 4.11331 11.3333 5.33331V8.66665H12.6667V3.01998ZM6 9.26665V14.6666H4.66667V9.26665C3.14517 8.95778 2 7.61265 2 5.99998V1.99998H3.33333V6.66665H4.66667V1.99998H6V6.66665H7.33333V1.99998H8.66667V5.99998C8.66667 7.61265 7.52147 8.95778 6 9.26665Z" fill="currentColor"/>
    </svg>
  )
}
