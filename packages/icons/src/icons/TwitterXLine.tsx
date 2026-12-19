import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TwitterXLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.99204 9.76733L10.1665 14H14.8332L9.5943 7.01487L13.9537 2H12.187L8.77604 5.92385L5.83317 2H1.1665L6.17374 8.67633L1.54594 14H3.31262L6.99204 9.76733ZM10.8332 12.6667L3.83317 3.33333H5.1665L12.1665 12.6667H10.8332Z" fill="currentColor"/>
    </svg>
  )
}
