import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CloseCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM8.00016 7.05736L6.11454 5.17174L5.17174 6.11454L7.05736 8.00016L5.17174 9.88576L6.11454 10.8286L8.00016 8.94296L9.88576 10.8286L10.8286 9.88576L8.94296 8.00016L10.8286 6.11454L9.88576 5.17174L8.00016 7.05736Z" fill="currentColor"/>
    </svg>
  )
}
