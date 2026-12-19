import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Home7Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6665 13.9999H3.33317C2.96498 13.9999 2.6665 13.7015 2.6665 13.3333V7.33325H0.666504L7.55137 1.07425C7.80564 0.843087 8.19404 0.843087 8.4483 1.07425L15.3332 7.33325H13.3332V13.3333C13.3332 13.7015 13.0347 13.9999 12.6665 13.9999ZM3.99984 12.6666H11.9998V6.10489L7.99984 2.46852L3.99984 6.10489V12.6666ZM7.99984 9.99992C7.07937 9.99992 6.33317 9.25372 6.33317 8.33325C6.33317 7.41279 7.07937 6.66657 7.99984 6.66657C8.9203 6.66657 9.6665 7.41279 9.6665 8.33325C9.6665 9.25372 8.9203 9.99992 7.99984 9.99992Z" fill="currentColor"/>
    </svg>
  )
}
