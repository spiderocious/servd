import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LandscapeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.5137 8.14413L10.0002 4L15.3335 14H1.3335L6.00016 5.33333L7.5137 8.14413ZM8.25996 9.49187L9.9917 12.6667H13.1113L9.9319 6.70533L8.25996 9.49187ZM3.56578 12.6667H8.43456L6.00016 8.14567L3.56578 12.6667ZM3.66683 5.33333C2.74636 5.33333 2.00016 4.58714 2.00016 3.66667C2.00016 2.74619 2.74636 2 3.66683 2C4.5873 2 5.3335 2.74619 5.3335 3.66667C5.3335 4.58714 4.5873 5.33333 3.66683 5.33333Z" fill="currentColor"/>
    </svg>
  )
}
