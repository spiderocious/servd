import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SkipLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.27597 7.99988L12.4712 4.80462L11.5284 3.86182L7.39037 7.99988L11.5284 12.1379L12.4712 11.1951L9.27597 7.99988ZM4.6665 11.9999V3.99988H5.99984V11.9999H4.6665Z" fill="currentColor"/>
    </svg>
  )
}
