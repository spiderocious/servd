import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerUpLeftDoubleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 6.66691L13.3334 12.6668L12.0001 12.6668L11.9999 8.00017H7.88539L10.5185 10.6333L9.57572 11.5761L5.33309 7.33344L9.57572 3.09082L10.5185 4.03363L7.88539 6.66684L13.3333 6.66691ZM5.83297 3.09082L6.77579 4.03363L3.47595 7.33344L6.77579 10.6333L5.83297 11.5761L1.59033 7.33344L5.83297 3.09082Z" fill="currentColor"/>
    </svg>
  )
}
