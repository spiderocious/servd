import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NurseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.97156 10.376C11.7438 11.0813 13.0486 12.7093 13.2926 14.6667H2.7085C2.95258 12.7093 4.25741 11.0813 6.02961 10.376L8.00056 13.3334L9.97156 10.376ZM12.0006 1.33337V5.33337C12.0006 7.54251 10.2097 9.33337 8.00056 9.33337C5.79143 9.33337 4.00057 7.54251 4.00057 5.33337V1.33337H12.0006ZM10.6672 5.33337H5.3339C5.3339 6.80611 6.52781 8.00004 8.00056 8.00004C9.47336 8.00004 10.6672 6.80611 10.6672 5.33337Z" fill="currentColor"/>
    </svg>
  )
}
