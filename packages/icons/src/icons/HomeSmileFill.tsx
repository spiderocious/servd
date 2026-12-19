import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeSmileFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 13.3333C13.3332 13.7015 13.0347 13.9999 12.6665 13.9999H3.33317C2.96498 13.9999 2.6665 13.7015 2.6665 13.3333V7.33325H0.666504L7.55137 1.07425C7.80564 0.843087 8.19404 0.843087 8.4483 1.07425L15.3332 7.33325H13.3332V13.3333ZM4.99984 8.66659C4.99984 10.3235 6.34298 11.6666 7.99984 11.6666C9.6567 11.6666 10.9998 10.3235 10.9998 8.66659H9.6665C9.6665 9.58705 8.9203 10.3333 7.99984 10.3333C7.07937 10.3333 6.33317 9.58705 6.33317 8.66659H4.99984Z" fill="currentColor"/>
    </svg>
  )
}
