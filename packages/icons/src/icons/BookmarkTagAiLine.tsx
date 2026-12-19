import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BookmarkTagAiLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <g clipPath="url(#bookmarktagailine__clip0_6117_24466)">
      <path d="M1.25342 8.20941V3.88098H5.58185L11.7679 10.067L7.43938 14.3954L1.25342 8.20941Z" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M3.14697 5.7746L4.22908 6.85671" strokeWidth="1.28" stroke="currentColor"/>
      <path d="M8.61328 4.01335C10.4874 4.01335 11.9866 2.51409 11.9866 0.640015C11.9866 2.51409 13.4858 4.01335 15.3599 4.01335C13.4858 4.01335 11.9866 5.5126 11.9866 7.38668C11.9866 5.5126 10.4874 4.01335 8.61328 4.01335Z" strokeWidth="1.28" stroke="currentColor"/>
      </g>
      <defs>
      <clipPath id="bookmarktagailine__clip0_6117_24466">
      <rect width="16" height="16" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  )
}
