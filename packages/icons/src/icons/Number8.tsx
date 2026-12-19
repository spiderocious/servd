import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number8({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 1C10.0249 1 11.6665 2.64162 11.6665 4.66667C11.6665 5.85053 11.1054 6.90333 10.2347 7.57373C11.4924 8.27273 12.3332 9.54573 12.3332 11C12.3332 13.2091 10.3931 15 7.99984 15C5.6066 15 3.6665 13.2091 3.6665 11C3.6665 9.54573 4.50724 8.27273 5.76452 7.5726C4.89422 6.90333 4.33317 5.85053 4.33317 4.66667C4.33317 2.64162 5.97479 1 7.99984 1ZM7.99984 8.33333C6.3202 8.33333 4.99984 9.55213 4.99984 11C4.99984 12.4479 6.3202 13.6667 7.99984 13.6667C9.67944 13.6667 10.9998 12.4479 10.9998 11C10.9998 9.55213 9.67944 8.33333 7.99984 8.33333ZM7.99984 2.33333C6.71117 2.33333 5.6665 3.378 5.6665 4.66667C5.6665 5.95533 6.71117 7 7.99984 7C9.2885 7 10.3332 5.95533 10.3332 4.66667C10.3332 3.378 9.2885 2.33333 7.99984 2.33333Z" fill="currentColor"/>
    </svg>
  )
}
