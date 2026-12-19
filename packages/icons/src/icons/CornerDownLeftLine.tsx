import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerDownLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 9.33345L12.6669 3.33352L11.3336 3.3335L11.3335 8.00012L4.55229 8.00018L7.18543 5.36701L6.24264 4.4242L2 8.66685L6.24264 12.9095L7.18543 11.9666L4.55227 9.33352L12.6668 9.33345Z" fill="currentColor"/>
    </svg>
  )
}
