import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileCloseLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 14.6667V13.3334H3.33333V2.66671H10V5.33337H12.6667V8.66671H13.9999V4.66671L10.6667 1.33337H2.66567C2.29833 1.33337 2 1.62941 2 1.99457V14.0055C2 14.3632 2.29651 14.6667 2.66227 14.6667H8ZM14.3571 14.0808L12.9429 12.6666L14.3571 11.2524L13.4143 10.3096L12.0001 11.7238L10.5859 10.3096L9.64307 11.2524L11.0573 12.6666L9.64307 14.0808L10.5859 15.0236L12.0001 13.6094L13.4143 15.0236L14.3571 14.0808Z" fill="currentColor"/>
    </svg>
  )
}
