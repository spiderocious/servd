import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ImageAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#imageaddfill__clip0_6117_26575)">
      <path d="M14.0002 10V12H16.0002V13.3333H14.0002V15.3333H12.6668V13.3333H10.6668V12H12.6668V10H14.0002ZM14.0056 2C14.3708 2 14.6668 2.29663 14.6668 2.66227L14.6673 8.89447C14.2501 8.74693 13.8012 8.66667 13.3335 8.66667V3.33333H2.66683L2.6675 12.6667L8.8621 6.47143C9.10203 6.23069 9.48016 6.21215 9.7417 6.41548L9.8045 6.47181L12.1682 8.83907C10.5275 9.33793 9.3335 10.8629 9.3335 12.6667C9.3335 13.1343 9.41376 13.5833 9.5613 14.0005L1.9947 14C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056ZM5.3335 4.66667C6.06988 4.66667 6.66683 5.26362 6.66683 6C6.66683 6.7364 6.06988 7.33333 5.3335 7.33333C4.59712 7.33333 4.00016 6.7364 4.00016 6C4.00016 5.26362 4.59712 4.66667 5.3335 4.66667Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="imageaddfill__clip0_6117_26575">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
