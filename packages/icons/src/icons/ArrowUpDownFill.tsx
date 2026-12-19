import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowUpDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 5.33333H5.33416L5.3335 13.3333H4.00016V5.33333H1.3335L4.66683 2L8.00016 5.33333ZM14.6668 10.6667L11.3335 14L8.00016 10.6667H10.6668V2.66667H12.0002V10.6667H14.6668Z" fill="currentColor"/>
    </svg>
  )
}
