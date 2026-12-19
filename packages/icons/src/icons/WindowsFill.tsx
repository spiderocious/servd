import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WindowsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00049 3.65268L6.91837 2.975V7.7268H2.00049V3.65268ZM2.00049 12.3473L6.91837 13.025V8.33213H2.00049V12.3473ZM7.45943 13.0973L14.0005 14V8.33213H7.45943V13.0973ZM7.45943 2.90268V7.7268H14.0005V2L7.45943 2.90268Z" fill="currentColor"/>
    </svg>
  )
}
