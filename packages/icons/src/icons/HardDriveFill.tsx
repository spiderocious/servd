import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HardDriveFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.3004 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V8.63377C2.21927 8.65557 2.44167 8.66671 2.66667 8.66671C6.34857 8.66671 9.33333 5.68194 9.33333 2.00004C9.33333 1.77504 9.3222 1.55265 9.3004 1.33337ZM10 10.6667V12H11.3333V10.6667H10ZM7.95873 1.33337C7.986 1.55177 8 1.77427 8 2.00004C8 4.94556 5.61219 7.33337 2.66667 7.33337C2.44089 7.33337 2.21839 7.31937 2 7.29211V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H7.95873Z" fill="currentColor"/>
    </svg>
  )
}
