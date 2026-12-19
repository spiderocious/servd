import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ContactsBookLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2 1.33337H12.6699C13.4045 1.33337 14 1.93218 14 2.66057V13.3395C14 14.0725 13.4049 14.6667 12.6699 14.6667H2V1.33337ZM4.66667 2.66671H3.33333V13.3334H4.66667V2.66671ZM6 13.3334H12.6667V2.66671H6V13.3334ZM7.33333 10.6667C7.33333 9.56211 8.22873 8.66671 9.33333 8.66671C10.4379 8.66671 11.3333 9.56211 11.3333 10.6667H7.33333ZM9.33333 8.00004C8.59693 8.00004 8 7.40311 8 6.66671C8 5.93033 8.59693 5.33337 9.33333 5.33337C10.0697 5.33337 10.6667 5.93033 10.6667 6.66671C10.6667 7.40311 10.0697 8.00004 9.33333 8.00004ZM14.6667 4.00004H16V6.66671H14.6667V4.00004ZM14.6667 8.00004H16V10.6667H14.6667V8.00004Z" fill="currentColor"/>
    </svg>
  )
}
