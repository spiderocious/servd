import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalSFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 3.3335H7.66683L9.69543 5.36209L5.36209 9.69543L3.3335 7.66683V12.6668H8.3335L6.3049 10.6382L10.6382 6.3049L12.6668 8.3335V3.3335Z" fill="currentColor"/>
    </svg>
  )
}
