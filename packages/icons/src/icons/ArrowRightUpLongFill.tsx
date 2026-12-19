import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightUpLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.81445 12.243L3.75713 13.1858L10.1618 6.78125L12.714 9.33352V3.28613L6.66663 3.28614L9.2189 5.83844L2.81445 12.243Z" fill="currentColor"/>
    </svg>
  )
}
