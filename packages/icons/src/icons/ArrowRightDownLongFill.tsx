import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowRightDownLongFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.75726 2.81445L2.81445 3.75713L9.21901 10.1618L6.66674 12.714H12.7141V6.66663L10.1618 9.21896L3.75726 2.81445Z" fill="currentColor"/>
    </svg>
  )
}
