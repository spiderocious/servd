import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TumblrFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.18018 5.08642C5.91203 4.71533 7.2105 3.17593 7.2105 1.33325H9.2307V4.7676H11.6549V7.19185H9.2307V10.8282C9.2307 11.171 9.3625 11.6328 9.83677 11.9393C10.1529 12.1437 10.8263 12.2447 11.857 12.2423V14.6666H9.02864C7.3551 14.6666 5.99836 13.3099 5.99836 11.6363V7.19185H4.18018V5.08642Z" fill="currentColor"/>
    </svg>
  )
}
