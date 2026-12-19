import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBookFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 1.33337V14.6667H2V1.33337H4.66667ZM6 1.33337H12.6699C13.4045 1.33337 14 1.93218 14 2.66057V13.3395C14 14.0725 13.4049 14.6667 12.6699 14.6667H6V1.33337ZM14.6667 4.00004H16V6.66671H14.6667V4.00004ZM14.6667 8.00004H16V10.6667H14.6667V8.00004ZM10 8.00004C10.7364 8.00004 11.3333 7.40311 11.3333 6.66671C11.3333 5.93033 10.7364 5.33337 10 5.33337C9.2636 5.33337 8.66667 5.93033 8.66667 6.66671C8.66667 7.40311 9.2636 8.00004 10 8.00004ZM8 10.6667H12C12 9.56211 11.1046 8.66671 10 8.66671C8.8954 8.66671 8 9.56211 8 10.6667Z" fill="currentColor"/>
    </svg>
  )
}
