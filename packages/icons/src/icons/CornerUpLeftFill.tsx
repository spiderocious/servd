import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpLeftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 6.66668L12.6669 12.6666H11.3336L11.3335 8.00001L6.27614 7.99994V11.6094L2 7.33328L6.27614 3.05713V6.66661L12.6668 6.66668Z" fill="currentColor"/>
    </svg>
  )
}
