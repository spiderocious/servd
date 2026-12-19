import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowTurnBackLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3338 12.1144L9.64347 10.424L8.70067 11.3669L12.0005 14.6667L15.3003 11.3669L14.3575 10.424L12.6671 12.1144V7.33333C12.6671 4.38781 10.2793 2 7.3338 2C4.3883 2 2.00049 4.38781 2.00049 7.33333V13.3333H3.33382V7.33333C3.33382 5.12419 5.12468 3.33333 7.3338 3.33333C9.54293 3.33333 11.3338 5.12419 11.3338 7.33333V12.1144Z" fill="currentColor"/>
    </svg>
  )
}
