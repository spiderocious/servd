import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VideoLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2.66227C2 2.29651 2.29663 2 2.66227 2H13.3377C13.7035 2 14 2.29663 14 2.66227V13.3377C14 13.7035 13.7034 14 13.3377 14H2.66227C2.29651 14 2 13.7034 2 13.3377V2.66227ZM3.33333 3.33333V12.6667H12.6667V3.33333H3.33333ZM7.08127 5.60973L10.3339 7.77813C10.4564 7.8598 10.4895 8.0254 10.4078 8.14793C10.3883 8.1772 10.3631 8.20233 10.3339 8.22187L7.08127 10.3903C6.95873 10.472 6.79313 10.4389 6.71147 10.3163C6.68227 10.2725 6.66667 10.2211 6.66667 10.1684V5.83161C6.66667 5.68433 6.78607 5.56494 6.93333 5.56494C6.986 5.56494 7.03747 5.58052 7.08127 5.60973Z" fill="currentColor"/>
    </svg>
  )
}
