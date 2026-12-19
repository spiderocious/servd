import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftDownLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1857 3.75726L12.243 2.81445L5.83839 9.21901L3.28613 6.66675V12.7141H9.33349L6.78123 10.1618L13.1857 3.75726Z" fill="currentColor"/>
    </svg>
  )
}
