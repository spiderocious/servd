import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Number9({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 1C10.3931 1 12.3332 2.9401 12.3332 5.33333C12.3332 6.12813 12.1192 6.87293 11.7457 7.51333L7.61517 14.666H6.07584L9.03504 9.54227C8.70337 9.62353 8.35664 9.66667 7.99984 9.66667C5.6066 9.66667 3.6665 7.7266 3.6665 5.33333C3.6665 2.9401 5.6066 1 7.99984 1ZM7.99984 2.33333C6.34298 2.33333 4.99984 3.67648 4.99984 5.33333C4.99984 6.9902 6.34298 8.33333 7.99984 8.33333C9.6567 8.33333 10.9998 6.9902 10.9998 5.33333C10.9998 3.67648 9.6567 2.33333 7.99984 2.33333Z" fill="currentColor"/>
    </svg>
  )
}
