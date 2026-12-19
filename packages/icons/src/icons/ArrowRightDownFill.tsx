import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.75757 8.70084L3.98633 4.92962L4.92913 3.98682L8.70037 7.75804L12.0002 4.45822V12.0007H4.45773L7.75757 8.70084Z" fill="currentColor"/>
    </svg>
  )
}
