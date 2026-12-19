import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.96637 5.29983L7.02357 6.24264L5.3337 4.552L5.3332 13.3333H3.99987L4.00037 4.552L2.30951 6.24264L1.3667 5.29983L4.66653 2L7.96637 5.29983ZM14.633 10.7002L11.3332 14L8.03337 10.7002L8.97617 9.75733L10.667 11.448L10.6665 2.66667H11.9998L12.0004 11.448L13.6902 9.75733L14.633 10.7002Z" fill="currentColor"/>
    </svg>
  )
}
