import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GitRepositoryCommitsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33333 11.3333V15.3333H8V11.3333H6L8.66667 7.99992L11.3333 11.3333H9.33333ZM10.6667 12.6666H12.6667V10.6666H12.1333L8.66667 6.33325L5.09804 10.6666H4.33333C3.78105 10.6666 3.33333 11.1143 3.33333 11.6666C3.33333 12.2189 3.78105 12.6666 4.33333 12.6666H6.66667V13.9999H4.33333C3.04467 13.9999 2 12.9553 2 11.6666V3.33325C2 2.22869 2.89543 1.33325 4 1.33325H13.3333C13.7015 1.33325 14 1.63173 14 1.99992V13.3333C14 13.7015 13.7015 13.9999 13.3333 13.9999H10.6667V12.6666ZM4.66667 3.33325V4.66659H6V3.33325H4.66667ZM4.66667 5.33325V6.66659H6V5.33325H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
