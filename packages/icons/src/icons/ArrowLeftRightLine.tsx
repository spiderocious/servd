import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.7002 8.03337L14 11.3332L10.7002 14.633L9.75733 13.6902L11.448 11.9994L2.66667 11.9999V10.6666L11.448 10.666L9.75733 8.97617L10.7002 8.03337ZM5.29983 1.3667L6.24264 2.30951L4.552 3.99937L13.3333 3.99987V5.3332L4.552 5.3327L6.24264 7.02357L5.29983 7.96637L2 4.66653L5.29983 1.3667Z" fill="currentColor"/>
    </svg>
  )
}
