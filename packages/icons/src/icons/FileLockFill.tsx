import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileLockFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 1.33337L14 4.66671V14.0055C14 14.3707 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457C2 1.62941 2.29663 1.33337 2.66227 1.33337H10.6667ZM10 7.33337V6.66671C10 5.56214 9.1046 4.66671 8 4.66671C6.8954 4.66671 6 5.56214 6 6.66671V7.33337H5.33333V10.6667H10.6667V7.33337H10ZM8.66667 7.33337H7.33333V6.66671C7.33333 6.29852 7.6318 6.00004 8 6.00004C8.3682 6.00004 8.66667 6.29852 8.66667 6.66671V7.33337Z" fill="currentColor"/>
    </svg>
  )
}
