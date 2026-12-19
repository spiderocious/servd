import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BarricadeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.0371 12.6667H14V14H2V12.6667H2.96296L3.55555 10H12.4445L13.0371 12.6667ZM11.5555 6L12.1481 8.66667H3.85185L4.44445 6H11.5555ZM11.2593 4.66667H4.74074L5.21732 2.52205C5.28511 2.21702 5.55565 2 5.86811 2H10.1319C10.4443 2 10.7149 2.21702 10.7827 2.52205L11.2593 4.66667Z" fill="currentColor"/>
    </svg>
  )
}
