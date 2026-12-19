import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowTurnForwardFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 5.3335V8.66683C11.3333 10.876 9.54247 12.6668 7.33333 12.6668C5.12419 12.6668 3.33333 10.876 3.33333 8.66683V2.66683H2V8.66683C2 11.6124 4.38781 14.0002 7.33333 14.0002C10.2789 14.0002 12.6667 11.6124 12.6667 8.66683V5.3335H15.3333L12 1.3335L8.66667 5.3335H11.3333Z" fill="currentColor"/>
    </svg>
  )
}
