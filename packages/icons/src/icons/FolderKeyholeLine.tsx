import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FolderKeyholeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.94296 2L8.2763 3.33333H14.0002C14.3684 3.33333 14.6668 3.63181 14.6668 4V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H6.94296ZM6.39069 3.33333H2.66683V12.6667H13.3335V4.66667H7.72403L6.39069 3.33333ZM8.00016 6C8.73656 6 9.3335 6.59695 9.3335 7.33333C9.3335 7.82653 9.0657 8.2572 8.66756 8.48787L8.66683 11.3333H7.3335L7.33343 8.48827C6.93496 8.25773 6.66683 7.82687 6.66683 7.33333C6.66683 6.59695 7.26376 6 8.00016 6Z" fill="currentColor"/>
    </svg>
  )
}
