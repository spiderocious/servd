import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CellphoneLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 1.33333H12.0002C12.3684 1.33333 12.6668 1.63181 12.6668 2V14C12.6668 14.3682 12.3684 14.6667 12.0002 14.6667H4.00016C3.63198 14.6667 3.3335 14.3682 3.3335 14V0H4.66683V1.33333ZM4.66683 6H11.3335V2.66667H4.66683V6ZM4.66683 7.33333V13.3333H11.3335V7.33333H4.66683Z" fill="currentColor"/>
    </svg>
  )
}
