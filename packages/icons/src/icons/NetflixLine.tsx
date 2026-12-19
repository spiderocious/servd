import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NetflixLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6567 11.472L10.6672 1.33337H12.0005V14.6667C11.5471 14.4889 11.0982 14.3778 10.6538 14.3334L5.33382 4.20148V14.3334C4.88938 14.3778 4.44493 14.4889 4.00049 14.6667V1.33337H5.33382L10.6567 11.472Z" fill="currentColor"/>
    </svg>
  )
}
