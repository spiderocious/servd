import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FacebookLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.6665 6.00004H11.6665L11.3332 7.33337H8.6665V13.3334H7.33317V7.33337H4.6665V6.00004H7.33317V4.75189C7.33317 3.56319 7.45697 3.13215 7.68937 2.69758C7.92177 2.26301 8.26284 1.92196 8.69737 1.68955C9.13197 1.45714 9.56297 1.33337 10.7517 1.33337C11.0997 1.33337 11.4046 1.36671 11.6665 1.43337V2.66671H10.7517C9.86924 2.66671 9.6005 2.7186 9.32617 2.8653C9.12397 2.97345 8.97324 3.12417 8.8651 3.32638C8.71837 3.60068 8.6665 3.86942 8.6665 4.75189V6.00004Z" fill="currentColor"/>
    </svg>
  )
}
