import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 6.66685L12.6669 12.6668H11.3336L11.3335 8.00019L4.5523 8.00012L7.18548 10.6333L6.24264 11.5761L2 7.33345L6.24264 3.09082L7.18548 4.03363L4.55227 6.66679L12.6668 6.66685Z" fill="currentColor"/>
    </svg>
  )
}
