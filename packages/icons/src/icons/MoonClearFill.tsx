import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoonClearFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#moonclearfill__clip0_6117_27792)">
      <path d="M6.5479 1.49197C6.19628 2.2551 6.00016 3.10465 6.00016 4C6.00016 7.31373 8.68643 10 12.0002 10C12.8955 10 13.7451 9.80387 14.5082 9.45227C13.8454 12.4358 11.1833 14.6667 8.00016 14.6667C4.31826 14.6667 1.3335 11.6819 1.3335 8C1.3335 4.81688 3.56436 2.15481 6.5479 1.49197ZM12.1096 1.52736L12.6668 1.66667V2.33333L12.1096 2.47264C11.6319 2.59207 11.2589 2.96507 11.1395 3.44278L11.0002 4H10.3335L10.1942 3.44278C10.0748 2.96507 9.70176 2.59207 9.22403 2.47264L8.66683 2.33333V1.66667L9.22403 1.52736C9.70176 1.40793 10.0748 1.03493 10.1942 0.557219L10.3335 0H11.0002L11.1395 0.557219C11.2589 1.03493 11.6319 1.40793 12.1096 1.52736ZM15.443 4.86069L16.0002 5V5.66667L15.443 5.80597C14.9652 5.9254 14.5922 6.2984 14.4728 6.77613L14.3335 7.33333H13.6668L13.5275 6.77613C13.4081 6.2984 13.0351 5.9254 12.5574 5.80597L12.0002 5.66667V5L12.5574 4.86069C13.0351 4.74127 13.4081 4.36827 13.5275 3.89055L13.6668 3.33333H14.3335L14.4728 3.89055C14.5922 4.36827 14.9652 4.74127 15.443 4.86069Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="moonclearfill__clip0_6117_27792">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
