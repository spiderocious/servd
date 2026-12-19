import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Forbid2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM11.2609 5.68225C11.1333 5.50322 10.9892 5.33235 10.8286 5.17174C10.668 5.01112 10.4971 4.86702 10.3181 4.73944L4.73944 10.3181C4.86702 10.4971 5.01112 10.668 5.17174 10.8286C5.33235 10.9892 5.50322 11.1333 5.68225 11.2609L11.2609 5.68225Z" fill="currentColor"/>
    </svg>
  )
}
