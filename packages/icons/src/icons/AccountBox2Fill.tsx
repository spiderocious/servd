import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AccountBox2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 3.33006C2 2.59549 2.59508 2 3.33006 2H12.6699C13.4045 2 14 2.59508 14 3.33006V12.6699C14 13.4045 13.4049 14 12.6699 14H3.33006C2.59549 14 2 13.4049 2 12.6699V3.33006ZM8 5.33333C8.3682 5.33333 8.66667 5.63181 8.66667 6C8.66667 6.36819 8.3682 6.66667 8 6.66667C7.6318 6.66667 7.33333 6.36819 7.33333 6C7.33333 5.63181 7.6318 5.33333 8 5.33333ZM8 8C9.1046 8 10 7.1046 10 6C10 4.89543 9.1046 4 8 4C6.8954 4 6 4.89543 6 6C6 7.1046 6.8954 8 8 8ZM8 10C8.7364 10 9.33333 10.5969 9.33333 11.3333H10.6667C10.6667 9.8606 9.47273 8.66667 8 8.66667C6.52724 8.66667 5.33333 9.8606 5.33333 11.3333H6.66667C6.66667 10.5969 7.2636 10 8 10Z" fill="currentColor"/>
    </svg>
  )
}
