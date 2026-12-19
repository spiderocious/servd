import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HomeWifiFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3332 13.3333C13.3332 13.7015 13.0347 13.9999 12.6665 13.9999H3.33317C2.96498 13.9999 2.6665 13.7015 2.6665 13.3333V7.33325H0.666504L7.55137 1.07425C7.80564 0.843087 8.19404 0.843087 8.4483 1.07425L15.3332 7.33325H13.3332V13.3333ZM4.6665 7.33325V8.66659C6.50745 8.66659 7.99984 10.159 7.99984 11.9999H9.33317C9.33317 9.42259 7.24384 7.33325 4.6665 7.33325ZM4.6665 9.99992V11.9999H6.6665C6.6665 10.8953 5.77107 9.99992 4.6665 9.99992Z" fill="currentColor"/>
    </svg>
  )
}
