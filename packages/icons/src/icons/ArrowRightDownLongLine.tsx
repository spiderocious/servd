import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDownLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.81445 3.75726L3.75713 2.81445L11.3807 10.4379V6.71413H12.714V12.7141H6.71399V11.3808H10.4379L2.81445 3.75726Z" fill="currentColor"/>
    </svg>
  )
}
