import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.99984 9.0595L11.7376 3.32178L12.6804 4.26459L6.94264 10.0023H11.9998V11.3356H4.6665V4.00232H5.99984V9.0595Z" fill="currentColor"/>
    </svg>
  )
}
