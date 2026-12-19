import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileForbidFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 7.78244C13.3938 7.49451 12.7157 7.33337 12 7.33337C9.42267 7.33337 7.33333 9.42271 7.33333 12C7.33333 12.9915 7.64253 13.9108 8.1698 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667L14 4.66671V7.78244ZM12 15.3334C10.1591 15.3334 8.66667 13.841 8.66667 12C8.66667 10.1591 10.1591 8.66671 12 8.66671C13.8409 8.66671 15.3333 10.1591 15.3333 12C15.3333 13.841 13.8409 15.3334 12 15.3334ZM11.1377 13.8051C11.3988 13.93 11.6913 14 12 14C13.1046 14 14 13.1046 14 12C14 11.6913 13.93 11.3988 13.8051 11.1378L11.1377 13.8051ZM10.1949 12.8623L12.8623 10.195C12.6012 10.07 12.3087 10 12 10C10.8954 10 10 10.8954 10 12C10 12.3088 10.07 12.6012 10.1949 12.8623Z" fill="currentColor"/>
    </svg>
  )
}
