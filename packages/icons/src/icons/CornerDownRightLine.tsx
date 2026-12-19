import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerDownRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33309 9.33345L3.33301 3.33352L4.66634 3.3335L4.66641 8.00012L11.4476 8.00018L8.8145 5.36701L9.7573 4.4242L13.9999 8.66685L9.7573 12.9095L8.8145 11.9666L11.4476 9.33352L3.33309 9.33345Z" fill="currentColor"/>
    </svg>
  )
}
