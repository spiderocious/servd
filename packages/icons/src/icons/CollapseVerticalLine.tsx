import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CollapseVerticalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99969 8.99983L11.2995 12.2997L10.3567 13.2425L8.66636 11.5521V15.3332H7.33302V11.5521L5.64431 13.2408L4.7015 12.298L7.99969 8.99983ZM7.33302 0.666504V4.44706L5.64301 2.75706L4.7002 3.69987L8.00002 6.99983L11.2998 3.70001L10.357 2.7572L8.66636 4.44788V0.666504H7.33302Z" fill="currentColor"/>
    </svg>
  )
}
