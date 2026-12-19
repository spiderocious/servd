import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarOffFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#starofffill__clip0_6117_27380)">
      <path d="M15.609 5.86136L12.0142 9.1857L6.47324 3.64468L8.00056 0.333496L10.2576 5.22687L15.609 5.86136ZM12.4151 13.3576L14.1288 15.0713L15.0716 14.1285L1.87228 0.929149L0.929476 1.87196L4.43904 5.38153L0.39209 5.86136L4.34848 9.5201L3.29826 14.8056L8.00056 12.1735L12.7028 14.8056L12.4151 13.3576Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="starofffill__clip0_6117_27380">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
