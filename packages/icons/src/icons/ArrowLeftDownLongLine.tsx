import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowLeftDownLongLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.1857 3.75726L12.243 2.81445L4.61947 10.4379V6.71413H3.28613V12.7141H9.28615V11.3808H5.56225L13.1857 3.75726Z" fill="currentColor"/>
    </svg>
  )
}
