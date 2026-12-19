import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBook2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 14.6667H4C2.89543 14.6667 2 13.7713 2 12.6667V3.33337C2 2.22881 2.89543 1.33337 4 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667ZM12.6667 13.3334V12H4C3.63181 12 3.33333 12.2985 3.33333 12.6667C3.33333 13.0349 3.63181 13.3334 4 13.3334H12.6667ZM8 6.66671C8.7364 6.66671 9.33333 6.06975 9.33333 5.33337C9.33333 4.59699 8.7364 4.00004 8 4.00004C7.2636 4.00004 6.66667 4.59699 6.66667 5.33337C6.66667 6.06975 7.2636 6.66671 8 6.66671ZM6 9.33337H10C10 8.22877 9.1046 7.33337 8 7.33337C6.8954 7.33337 6 8.22877 6 9.33337Z" fill="currentColor"/>
    </svg>
  )
}
