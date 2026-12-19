import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Shining2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#shining2fill__clip0_6117_27816)">
      <path d="M8.00016 0.333496L10.6668 5.3335L15.6668 8.00016L10.6668 10.6668L8.00016 15.6668L5.3335 10.6668L0.333496 8.00016L5.3335 5.3335L8.00016 0.333496Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="shining2fill__clip0_6117_27816">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
