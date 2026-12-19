import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpRightDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66659 6.66691L2.6665 12.6668L3.99984 12.6668L3.9999 8.00017H8.11445L5.48131 10.6333L6.42412 11.5761L10.6668 7.33344L6.42412 3.09082L5.48131 4.03363L8.11452 6.66684L2.66659 6.66691ZM10.1669 3.09082L9.22405 4.03363L12.5239 7.33344L9.22405 10.6333L10.1669 11.5761L14.4095 7.33344L10.1669 3.09082Z" fill="currentColor"/>
    </svg>
  )
}
