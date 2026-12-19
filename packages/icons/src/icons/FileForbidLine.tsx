import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileForbidLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.5266 13.3334C7.66993 13.815 7.88893 14.264 8.1698 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9999 4.66671V7.78237C13.5854 7.58551 13.1374 7.44797 12.6667 7.38064V5.33337H10V2.66671H3.33333V13.3334H7.5266ZM12 15.3334C10.1591 15.3334 8.66667 13.841 8.66667 12C8.66667 10.1591 10.1591 8.66671 12 8.66671C13.8409 8.66671 15.3333 10.1591 15.3333 12C15.3333 13.841 13.8409 15.3334 12 15.3334ZM11.1377 13.8051C11.3988 13.93 11.6913 14 12 14C13.1046 14 14 13.1046 14 12C14 11.6913 13.93 11.3988 13.8051 11.1378L11.1377 13.8051ZM10.1949 12.8623L12.8623 10.195C12.6012 10.07 12.3087 10 12 10C10.8954 10 10 10.8954 10 12C10 12.3088 10.07 12.6012 10.1949 12.8623Z" fill="currentColor"/>
    </svg>
  )
}
