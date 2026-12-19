import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RssLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 11.3333C3.47276 11.3333 4.66667 12.5273 4.66667 14H2V11.3333ZM2 6.66667C6.05009 6.66667 9.33333 9.94993 9.33333 14H8C8 10.6863 5.31371 8 2 8V6.66667ZM2 2C8.6274 2 14 7.3726 14 14H12.6667C12.6667 8.10893 7.89107 3.33333 2 3.33333V2Z" fill="currentColor"/>
    </svg>
  )
}
