import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Shining2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#shining2line__clip0_6117_27818)">
      <path d="M10.6668 5.3335L15.6668 8.00016L10.6668 10.6668L8.00016 15.6668L5.3335 10.6668L0.333496 8.00016L5.3335 5.3335L8.00016 0.333496L10.6668 5.3335ZM12.8335 8.00016L9.6813 6.319L8.00016 3.16683L6.319 6.319L3.16683 8.00016L6.319 9.6813L8.00016 12.8335L9.6813 9.6813L12.8335 8.00016Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="shining2line__clip0_6117_27818">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
