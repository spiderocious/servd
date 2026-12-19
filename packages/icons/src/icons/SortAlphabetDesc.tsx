import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SortAlphabetDesc({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.24607 7.33333H1.77783L4.00017 2H5.3335L7.55577 7.33333H6.08759L5.81437 6.66667H3.51929L3.24607 7.33333ZM4.06574 5.33333H5.26792L4.66683 3.86667L4.06574 5.33333ZM14.6668 5.33333L12.0001 2L9.33343 5.33333H11.3334V14H12.6668V5.33333H14.6668ZM7.33343 8.66667H2.00011V10H5.23626L2.00011 12.6667V14H7.33343V12.6667H4.09753L7.33343 10V8.66667Z" fill="currentColor"/>
    </svg>
  )
}
