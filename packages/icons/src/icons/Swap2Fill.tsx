import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Swap2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.4715 1.52859L10.5287 2.4714L12.0573 4H8.6668V5.33333H12.0573L10.5287 6.86192L11.4715 7.80472L14.6096 4.66666L11.4715 1.52859ZM4.66677 7.66666C6.32362 7.66666 7.6668 6.32352 7.6668 4.66666C7.6668 3.00981 6.32362 1.66666 4.66677 1.66666C3.00991 1.66666 1.66677 3.00981 1.66677 4.66666C1.66677 6.32352 3.00991 7.66666 4.66677 7.66666ZM3.94291 12L5.47151 13.5286L4.52869 14.4714L1.39062 11.3333L4.52869 8.19526L5.47151 9.13806L3.94291 10.6667H7.33347V12H3.94291ZM9.33347 8.66666C8.96527 8.66666 8.6668 8.96512 8.6668 9.33332V13.3333C8.6668 13.7015 8.96527 14 9.33347 14H13.3335C13.7016 14 14.0001 13.7015 14.0001 13.3333V9.33332C14.0001 8.96512 13.7016 8.66666 13.3335 8.66666H9.33347Z" fill="currentColor"/>
    </svg>
  )
}
