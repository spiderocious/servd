import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AlignTop({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2H14V3.33333H2V2ZM5.33333 7.33333V14H4V7.33333H2L4.66667 4.66667L7.33333 7.33333H5.33333ZM12 7.33333V14H10.6667V7.33333H8.66667L11.3333 4.66667L14 7.33333H12Z" fill="currentColor"/>
    </svg>
  )
}
