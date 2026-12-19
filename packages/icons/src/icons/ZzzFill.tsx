import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ZzzFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 7.33333V8.66667L3.78171 12.6667H7.33333V14H2V12.6667L5.55038 8.66667H2V7.33333H7.33333ZM14 2V3.33333L10.4484 7.33333H14V8.66667H8.66667V7.33333L12.2171 3.33333H8.66667V2H14Z" fill="currentColor"/>
    </svg>
  )
}
