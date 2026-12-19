import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowGoBackLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.88578 4.66621L5.57614 6.35657L4.63333 7.29937L1.3335 3.99954L4.63333 0.699707L5.57614 1.64252L3.88578 3.33287H8.66683C11.6124 3.33287 14.0002 5.72069 14.0002 8.66624C14.0002 11.6117 11.6124 13.9996 8.66683 13.9996H2.66683V12.6662H8.66683C10.876 12.6662 12.6668 10.8754 12.6668 8.66624C12.6668 6.45707 10.876 4.66621 8.66683 4.66621H3.88578Z" fill="currentColor"/>
    </svg>
  )
}
