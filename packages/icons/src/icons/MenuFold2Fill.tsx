import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuFold2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66667 2.33325L6 5.66629L2.66667 8.99992V2.33325ZM14 13.3329V11.9996H2V13.3329H14ZM14 8.66625V7.33292H8V8.66625H14ZM14 3.99959V2.66626H8V3.99959H14Z" fill="currentColor"/>
    </svg>
  )
}
