import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuestionAnswerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.6362 9.99992L0.666504 12.3333V1.99992C0.666504 1.63173 0.964984 1.33325 1.33317 1.33325H11.3332C11.7014 1.33325 11.9998 1.63173 11.9998 1.99992V9.99992H3.6362ZM3.17505 8.66659H10.6665V2.66659H1.99984V9.58999L3.17505 8.66659ZM5.33317 11.3333H12.158L13.3332 12.2567V5.33325H13.9998C14.368 5.33325 14.6665 5.63173 14.6665 5.99992V14.9999L11.6968 12.6666H5.99984C5.63165 12.6666 5.33317 12.3681 5.33317 11.9999V11.3333Z" fill="currentColor"/>
    </svg>
  )
}
