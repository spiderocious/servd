import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DrinksLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3335 1.33333H4.1368C3.73956 1.33333 3.39755 1.61371 3.31965 2.00323L2.78696 4.66667H1.3335V6H2.73933L3.6542 13.9289C3.70272 14.3493 4.05876 14.6667 4.48204 14.6667H11.5183C11.9416 14.6667 12.2976 14.3493 12.3461 13.9289L13.261 6H14.6668V4.66667H13.2134L12.6807 2.00323C12.6028 1.61371 12.2608 1.33333 11.8635 1.33333H10.6668V0H9.3335V1.33333ZM11.8536 4.66667H4.1467L4.5467 2.66667H11.4536L11.8536 4.66667ZM4.08151 6H11.9188L11.0727 13.3333H4.92766L4.08151 6Z" fill="currentColor"/>
    </svg>
  )
}
