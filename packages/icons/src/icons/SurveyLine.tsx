import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SurveyLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3333 1.33331V2.66665H13.3377C13.7035 2.66665 14 2.96328 14 3.32891V14.0044C14 14.3701 13.7034 14.6666 13.3377 14.6666H2.66227C2.29651 14.6666 2 14.37 2 14.0044V3.32891C2 2.96315 2.29663 2.66665 2.66227 2.66665H4.66667V1.33331H11.3333ZM4.66667 3.99998H3.33333V13.3333H12.6667V3.99998H11.3333V5.33331H4.66667V3.99998ZM6 10.6666V12H4.66667V10.6666H6ZM6 8.66665V9.99998H4.66667V8.66665H6ZM6 6.66665V7.99998H4.66667V6.66665H6ZM10 2.66665H6V3.99998H10V2.66665Z" fill="currentColor"/>
    </svg>
  )
}
