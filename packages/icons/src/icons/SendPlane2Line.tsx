import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SendPlane2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.33333 0.896973C2.3895 0.896973 2.44476 0.911166 2.49397 0.938233L14.8023 7.70779C14.9636 7.79652 15.0225 7.99919 14.9337 8.16052C14.9033 8.21592 14.8577 8.26152 14.8023 8.29199L2.49397 15.0615C2.33267 15.1503 2.12998 15.0914 2.04126 14.9301C2.01419 14.8809 2 14.8257 2 14.7695V1.23031C2 1.04621 2.14924 0.896973 2.33333 0.896973ZM3.33333 2.92158V7.33319H6.66667V8.66652H3.33333V13.0782L12.5666 7.99985L3.33333 2.92158Z" fill="currentColor"/>
    </svg>
  )
}
