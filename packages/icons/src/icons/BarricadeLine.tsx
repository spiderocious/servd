import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BarricadeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.32882 12.6667H11.6712L11.2267 10.6667H4.77327L4.32882 12.6667ZM13.0371 12.6667H14V14H2V12.6667H2.96296L5.21732 2.52205C5.28511 2.21702 5.55565 2 5.86811 2H10.1319C10.4443 2 10.7149 2.21702 10.7827 2.52205L13.0371 12.6667ZM5.06956 9.33333H10.9305L10.3379 6.66667H5.66215L5.06956 9.33333ZM5.95845 5.33333H10.0415L9.59713 3.33333H6.40289L5.95845 5.33333Z" fill="currentColor"/>
    </svg>
  )
}
