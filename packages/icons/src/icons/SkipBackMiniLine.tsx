import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipBackMiniLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 4C5.03485 4 5.33333 4.29848 5.33333 4.66667V11.3333C5.33333 11.7015 5.03485 12 4.66667 12C4.29848 12 4 11.7015 4 11.3333V4.66667C4 4.29848 4.29848 4 4.66667 4ZM10 9.4268V6.57323L7.97873 8L10 9.4268ZM6.05246 8.27233C6.02139 8.2504 5.99429 8.22327 5.97236 8.1922C5.8662 8.0418 5.90206 7.83387 6.05246 7.72767L10.8078 4.37099C10.864 4.33129 10.9311 4.30997 11 4.30997C11.1841 4.30997 11.3333 4.45921 11.3333 4.64331V11.3567C11.3333 11.4255 11.312 11.4927 11.2723 11.5489C11.1661 11.6993 10.9582 11.7352 10.8078 11.629L6.05246 8.27233Z" fill="currentColor"/>
    </svg>
  )
}
