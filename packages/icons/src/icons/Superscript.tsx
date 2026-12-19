import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Superscript({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.73045 3.33334L7 7.28554L10.2695 3.33334H12L7.8652 8.33141L12 13.3295V13.3333H10.2727L7 9.37727L3.72728 13.3333H2V13.3295L6.13477 8.33141L2 3.33334H3.73045ZM14.3671 4.38687C14.4695 4.28969 14.5333 4.15231 14.5333 4.00001C14.5333 3.70545 14.2945 3.46667 14 3.46667C13.7055 3.46667 13.4667 3.70545 13.4667 4.00001C13.4667 4.05083 13.4738 4.1 13.4871 4.14656L12.7177 4.36639C12.6845 4.24999 12.6667 4.12707 12.6667 4.00001C12.6667 3.26363 13.2636 2.66667 14 2.66667C14.7364 2.66667 15.3333 3.26363 15.3333 4.00001C15.3333 4.38183 15.1729 4.72616 14.9157 4.96923L13.8294 6.00001H15.3333V6.66667H12.6667V6.00001L14.3671 4.38687Z" fill="currentColor"/>
    </svg>
  )
}
