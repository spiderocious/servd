import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Settings2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#settings2fill__clip0_6117_27264)">
      <path d="M5.79108 2.66664L7.52883 0.928908C7.78917 0.668554 8.2113 0.668554 8.47163 0.928908L10.2094 2.66664H12.6669C13.0351 2.66664 13.3336 2.96512 13.3336 3.33331V5.79083L15.0713 7.52859C15.3316 7.78892 15.3316 8.21105 15.0713 8.47139L13.3336 10.2091V12.6667C13.3336 13.0349 13.0351 13.3333 12.6669 13.3333H10.2094L8.47163 15.0711C8.2113 15.3314 7.78917 15.3314 7.52883 15.0711L5.79108 13.3333H3.33355C2.96537 13.3333 2.66689 13.0349 2.66689 12.6667V10.2091L0.929152 8.47139C0.668798 8.21105 0.668798 7.78892 0.929152 7.52859L2.66689 5.79083V3.33331C2.66689 2.96512 2.96537 2.66664 3.33355 2.66664H5.79108ZM8.00023 9.99999C9.10476 9.99999 10.0002 9.10452 10.0002 7.99999C10.0002 6.89539 9.10476 5.99997 8.00023 5.99997C6.89563 5.99997 6.00022 6.89539 6.00022 7.99999C6.00022 9.10452 6.89563 9.99999 8.00023 9.99999Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="settings2fill__clip0_6117_27264">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
