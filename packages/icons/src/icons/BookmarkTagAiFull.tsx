import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookmarkTagAiFull({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#bookmarktagaifull__clip0_6117_24463)">
      <path d="M13.0384 10.2467L7.3906 15.8945L0 8.50393V2.85612H5.64779L13.0384 10.2467ZM2.25391 6.05273L3.43034 7.2292L4.37305 6.28646L3.19661 5.11003L2.25391 6.05273ZM13.1706 0.146485C13.2433 1.60443 14.3956 2.75672 15.8535 2.82943L16 2.83333V3.83333C14.4243 3.83333 13.1667 5.09096 13.1667 6.66667H12.1667L12.1627 6.52018C12.0877 5.01373 10.8599 3.83333 9.33333 3.83333V2.83333L9.4798 2.82943C10.9863 2.7543 12.1667 1.52656 12.1667 0H13.1667L13.1706 0.146485Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="bookmarktagaifull__clip0_6117_24463">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
