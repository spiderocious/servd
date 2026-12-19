import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CameraOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#cameraofffill__clip0_6117_26455)">
      <path d="M13.0574 14H2.00027C1.63208 14 1.33361 13.7015 1.33361 13.3333V4.00002C1.33361 3.63183 1.63208 3.33336 2.00027 3.33336H2.39079L0.929199 1.87177L1.87201 0.928955L15.0714 14.1283L14.1285 15.0711L13.0574 14ZM5.03713 5.97969C4.39285 6.68974 4.00027 7.6324 4.00027 8.66667C4.00027 10.8758 5.79113 12.6667 8.0003 12.6667C9.03457 12.6667 9.97723 12.2741 10.6873 11.6299L9.74277 10.6853C9.27543 11.0891 8.66637 11.3333 8.0003 11.3333C6.52751 11.3333 5.33361 10.1395 5.33361 8.66667C5.33361 8.0006 5.57783 7.39154 5.98161 6.9242L5.03713 5.97969ZM14.667 11.8572L11.9701 9.1604C11.99 8.9986 12.0003 8.83387 12.0003 8.66667C12.0003 6.45756 10.2094 4.66669 8.0003 4.66669C7.8331 4.66669 7.66837 4.67694 7.50657 4.69686L5.40501 2.59529L6.00027 2.00002H10.0003L11.3336 3.33336H14.0003C14.3684 3.33336 14.667 3.63183 14.667 4.00002V11.8572ZM9.00583 6.19612C9.66983 6.46666 10.2003 6.99714 10.4708 7.66114L9.00583 6.19612Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="cameraofffill__clip0_6117_26455">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
