import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RssFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2C8.6274 2 14 7.3726 14 14H12C12 8.47713 7.52287 4 2 4V2ZM2 6.66667C6.05009 6.66667 9.33333 9.94993 9.33333 14H7.33333C7.33333 11.0545 4.94552 8.66667 2 8.66667V6.66667ZM2 11.3333C3.47276 11.3333 4.66667 12.5273 4.66667 14H2V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
