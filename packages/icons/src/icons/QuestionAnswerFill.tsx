import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuestionAnswerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33317 12H12.158L13.3332 12.9234V6H13.9998C14.368 6 14.6665 6.29848 14.6665 6.66667V15.6667L11.6968 13.3333H5.99984C5.63165 13.3333 5.33317 13.0349 5.33317 12.6667V12ZM3.6362 10.6667L0.666504 13V2.66667C0.666504 2.29848 0.964984 2 1.33317 2H11.3332C11.7014 2 11.9998 2.29848 11.9998 2.66667V10.6667H3.6362Z" fill="currentColor"/>
    </svg>
  )
}
