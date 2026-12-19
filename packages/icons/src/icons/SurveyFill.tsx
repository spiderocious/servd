import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SurveyFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 2.66665V5.33331H12V2.66665H13.3377C13.7035 2.66665 14 2.96328 14 3.32891V14.0044C14 14.3701 13.7034 14.6666 13.3377 14.6666H2.66227C2.29651 14.6666 2 14.37 2 14.0044V3.32891C2 2.96315 2.29663 2.66665 2.66227 2.66665H4ZM6 11.3333H4.66667V12.6666H6V11.3333ZM6 9.33331H4.66667V10.6666H6V9.33331ZM6 7.33331H4.66667V8.66665H6V7.33331ZM10.6667 1.33331V3.99998H5.33333V1.33331H10.6667Z" fill="currentColor"/>
    </svg>
  )
}
