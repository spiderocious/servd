import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowTurnForwardLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3338 3.88578V8.66683C11.3338 10.876 9.54293 12.6668 7.3338 12.6668C5.12468 12.6668 3.33382 10.876 3.33382 8.66683V2.66683H2.00049V8.66683C2.00049 11.6124 4.3883 14.0002 7.3338 14.0002C10.2793 14.0002 12.6671 11.6124 12.6671 8.66683V3.88578L14.3575 5.57614L15.3003 4.63333L12.0005 1.3335L8.70067 4.63333L9.64347 5.57614L11.3338 3.88578Z" fill="currentColor"/>
    </svg>
  )
}
