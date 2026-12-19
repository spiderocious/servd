import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MenuUnfold2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 2.33325V8.99992L10.6667 5.66629L14 2.33325ZM14 13.3329V11.9996H2V13.3329H14ZM8 8.66625V7.33292H2V8.66625H8ZM8 3.99959V2.66626H2V3.99959H8Z" fill="currentColor"/>
    </svg>
  )
}
