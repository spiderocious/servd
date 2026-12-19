import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowGoForwardFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 4.6665H7.33333C5.12419 4.6665 3.33333 6.45736 3.33333 8.6665C3.33333 10.8756 5.12419 12.6665 7.33333 12.6665H13.3333V13.9998H7.33333C4.38781 13.9998 2 11.612 2 8.6665C2 5.72098 4.38781 3.33317 7.33333 3.33317H10.6667V0.666504L14.6667 3.99984L10.6667 7.33317V4.6665Z" fill="currentColor"/>
    </svg>
  )
}
