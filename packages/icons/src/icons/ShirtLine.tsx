import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShirtLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66517 13.3333H12.6652V10.6667H9.9985V9.33333H12.6652V4H11.3318V7.33333L8.66517 6.26667V13.3333ZM7.33184 13.3333V6.26667L4.6652 7.33333V4H3.33187V13.3333H7.33184ZM4.6652 2.66667V2H11.3318V2.66667H13.3318C13.7 2.66667 13.9985 2.96515 13.9985 3.33333V14C13.9985 14.3682 13.7 14.6667 13.3318 14.6667H2.6652C2.29701 14.6667 1.99854 14.3682 1.99854 14V3.33333C1.99854 2.96515 2.29701 2.66667 2.6652 2.66667H4.6652ZM7.9985 5.33333L10.3318 3.33333H5.6652L7.9985 5.33333Z" fill="currentColor"/>
    </svg>
  )
}
