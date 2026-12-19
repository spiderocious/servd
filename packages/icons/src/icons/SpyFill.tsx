import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SpyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 8.66667C12.8062 8.66667 14.0002 9.8606 14.0002 11.3333C14.0002 12.8061 12.8062 14 11.3335 14C9.90536 14 8.66683 12.8067 8.66683 11.3333H7.3335C7.3335 12.8061 6.13959 14 4.66683 14C3.19407 14 2.00016 12.8061 2.00016 11.3333C2.00016 9.8606 3.19407 8.66667 4.66683 8.66667C5.65384 8.66667 6.51561 9.20287 6.9767 9.99993H9.02363C9.4847 9.20287 10.3465 8.66667 11.3335 8.66667ZM1.3335 8V6.66667H2.66683V4.66667C2.66683 3.19391 3.86074 2 5.3335 2H10.6668C12.1396 2 13.3335 3.19391 13.3335 4.66667V6.66667H14.6668V8H1.3335Z" fill="currentColor"/>
    </svg>
  )
}
