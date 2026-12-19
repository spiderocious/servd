import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DirectionLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#directionline__clip0_6117_26132)">
      <path d="M8.00023 2.34312L2.34337 7.99999L8.00023 13.6569L13.6571 7.99999L8.00023 2.34312ZM8.47163 0.928908L15.0713 7.52859C15.3316 7.78892 15.3316 8.21105 15.0713 8.47139L8.47163 15.0711C8.2113 15.3314 7.78917 15.3314 7.52883 15.0711L0.929152 8.47139C0.668798 8.21105 0.668798 7.78892 0.929152 7.52859L7.52883 0.928908C7.78917 0.668554 8.2113 0.668554 8.47163 0.928908ZM8.6669 6.66665V4.99997L11.0002 7.33332L8.6669 9.66665V7.99999H6.6669V9.99999H5.33355V7.33332C5.33355 6.96512 5.63203 6.66665 6.00022 6.66665H8.6669Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="directionline__clip0_6117_26132">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
