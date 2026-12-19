import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileShredLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.00016 8.00004H12.0002V5.33337H9.3335V2.66671H4.00016V8.00004ZM2.66683 8.00004V1.99697C2.66683 1.63047 2.96339 1.33337 3.33055 1.33337H10.0002L13.3333 4.66671L13.3335 8.00004H14.6668V9.33337H1.3335V8.00004H2.66683ZM2.00016 10.6667H3.3335V14.6667H2.00016V10.6667ZM12.6668 10.6667H14.0002V14.6667H12.6668V10.6667ZM10.0002 10.6667H11.3335V14.6667H10.0002V10.6667ZM7.3335 10.6667H8.66683V14.6667H7.3335V10.6667ZM4.66683 10.6667H6.00016V14.6667H4.66683V10.6667Z" fill="currentColor"/>
    </svg>
  )
}
