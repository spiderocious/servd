import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeHeartLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 13.3333C13.3332 13.7015 13.0347 13.9999 12.6665 13.9999H3.33317C2.96498 13.9999 2.6665 13.7015 2.6665 13.3333V7.33325H0.666504L7.55137 1.07425C7.80564 0.843087 8.19404 0.843087 8.4483 1.07425L15.3332 7.33325H13.3332V13.3333ZM11.9998 12.6666V6.10489L7.99984 2.46852L3.99984 6.10489V12.6666H11.9998ZM7.99984 11.3333L5.76066 9.09405C5.17488 8.50825 5.17488 7.55852 5.76066 6.97272C6.34645 6.38696 7.29617 6.38696 7.88197 6.97272L7.99984 7.09059L8.1177 6.97272C8.7035 6.38696 9.65324 6.38696 10.239 6.97272C10.8248 7.55852 10.8248 8.50825 10.239 9.09405L7.99984 11.3333Z" fill="currentColor"/>
    </svg>
  )
}
