import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Polaroid2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 2.66227C2 2.29651 2.29663 2 2.66227 2H13.3377C13.7035 2 14 2.29663 14 2.66227V13.3377C14 13.7035 13.7034 14 13.3377 14H2.66227C2.29651 14 2 13.7034 2 13.3377V2.66227ZM4 11.3333V12.6667H12V11.3333H4ZM3.33333 3.33333V4.66667H4.66667V3.33333H3.33333ZM8 8C7.2636 8 6.66667 7.40307 6.66667 6.66667C6.66667 5.93029 7.2636 5.33333 8 5.33333C8.7364 5.33333 9.33333 5.93029 9.33333 6.66667C9.33333 7.40307 8.7364 8 8 8ZM8 9.33333C9.47273 9.33333 10.6667 8.1394 10.6667 6.66667C10.6667 5.19391 9.47273 4 8 4C6.52724 4 5.33333 5.19391 5.33333 6.66667C5.33333 8.1394 6.52724 9.33333 8 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
