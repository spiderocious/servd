import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandLeftRightLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.02869 3.86182L1.89062 7.99992L6.02869 12.138L6.97153 11.1951L3.77624 7.99992L6.97153 4.80462L6.02869 3.86182ZM9.97133 12.138L14.1094 7.99998L9.97133 3.86192L9.02846 4.80472L12.2237 7.99998L9.02846 11.1952L9.97133 12.138Z" fill="currentColor"/>
    </svg>
  )
}
