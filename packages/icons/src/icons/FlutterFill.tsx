import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlutterFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.0026 1.33398L2.33594 8.00067L4.39149 10.0562L13.1115 1.33398H9.0026ZM8.999 7.46593L5.41552 11.0799L8.99706 14.6665H13.1228L9.53166 11.0666L13.1237 7.46653L8.999 7.46593Z" fill="currentColor"/>
    </svg>
  )
}
