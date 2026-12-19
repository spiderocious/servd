import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCloseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12 8.66671C12.7285 8.66671 13.4116 8.86151 13.9999 9.20177L13.9999 4.66671L10.6667 1.33337H2.66567C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H8.53513C8.1948 14.0784 8 13.3953 8 12.6667C8 10.4576 9.79087 8.66671 12 8.66671ZM14.3571 14.0808L12.9429 12.6666L14.3571 11.2524L13.4143 10.3096L12.0001 11.7238L10.5859 10.3096L9.64307 11.2524L11.0573 12.6666L9.64307 14.0808L10.5859 15.0236L12.0001 13.6094L13.4143 15.0236L14.3571 14.0808Z" fill="currentColor"/>
    </svg>
  )
}
