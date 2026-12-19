import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StarOffLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#staroffline__clip0_6117_27382)">
      <path d="M15.609 5.86136L12.0142 9.1857L11.0707 8.24216L12.5814 6.8451L9.3595 6.46306L8.00056 3.51684L7.4781 4.64953L6.47324 3.64468L8.00056 0.333496L10.2576 5.22687L15.609 5.86136ZM5.6394 6.58188L3.41964 6.8451L5.8017 9.04796L5.16938 12.2302L8.00056 10.6455L10.8317 12.2302L10.7186 11.6611L5.6394 6.58188ZM12.4151 13.3576L12.7028 14.8056L8.00056 12.1735L3.29826 14.8056L4.34848 9.5201L0.39209 5.86136L4.43904 5.38153L0.929476 1.87196L1.87228 0.929149L15.0716 14.1285L14.1288 15.0713L12.4151 13.3576Z" fill="currentColor"/>
      </g>
      <defs>
      <clipPath id="staroffline__clip0_6117_27382">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
