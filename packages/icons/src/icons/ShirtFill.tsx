import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShirtFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.6652 2.66667V7.33333L7.9985 5.66667L11.3318 7.33333V2.66667H13.3318C13.7 2.66667 13.9985 2.96515 13.9985 3.33333V14C13.9985 14.3682 13.7 14.6667 13.3318 14.6667H2.6652C2.29701 14.6667 1.99854 14.3682 1.99854 14V3.33333C1.99854 2.96515 2.29701 2.66667 2.6652 2.66667H4.6652ZM7.9985 5.33333L4.99854 2H10.9985L7.9985 5.33333ZM8.66517 7.49073L7.9985 7.1574L7.33184 7.49073V13.3333H8.66517V7.49073ZM9.9985 9.33333V10.6667H12.6652V9.33333H9.9985Z" fill="currentColor"/>
    </svg>
  )
}
